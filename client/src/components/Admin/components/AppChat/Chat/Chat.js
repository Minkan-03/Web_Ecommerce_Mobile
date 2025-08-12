import React, { useEffect, useState } from "react";
import axios from "axios";
import io from "socket.io-client";
import { useSelector } from "react-redux";
import ListMessage from "./ListMessage";
import TypeMessage from "./TypeMessage";

function Chat(props) {
  const ENDPOINT = process.env.REACT_APP_BASE_URL_SOCKET;
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const { userInfo } = useSelector((state) => state.userSignin);
  const idConversation = useSelector((state) => state.chat.idConversation);
  const nameConversation = useSelector(state => state.chat.nameConversation)

  useEffect(() => {
    const newSocket = io(ENDPOINT);
    setSocket(newSocket);

    return () => newSocket.disconnect();
  }, []);

  useEffect(() => {
    if (!idConversation) return;

    const getAllMessageByConversation = async () => {
      const { data } = await axios.get(
        `${process.env.REACT_APP_BASE_URL_API}/chat/message?idConversation=${idConversation}`
      );
      setMessages(data.messageList || []);
    };

    getAllMessageByConversation();
  }, [idConversation]);

  useEffect(() => {
    if (!socket || !idConversation) return;

    socket.emit('admin_join_conversation', idConversation);

    socket.on('newMessage', (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      socket.off('newMessage');
    };
  }, [socket, idConversation]);

  const handleFormSubmit = async (message) => {
    if (!socket || !userInfo || !idConversation) return;

    const payload = {
      sender: userInfo.name,
      message,
      idConversation,
    };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BASE_URL_API}/chat/save`,
      payload
    );

    socket.emit('chat', data);
  };

  return (
    <div className="ad-chatuser">
      <div className="ad-chatuser-user">
        <span className="ad-chatuser-user-name">{nameConversation}</span>
      </div>

      {messages ? (
        <ListMessage messages={messages} user={userInfo}></ListMessage>
      ) : (
        ""
      )}

      <TypeMessage onSubmit={handleFormSubmit}></TypeMessage>
    </div>
  );
}

export default Chat;
