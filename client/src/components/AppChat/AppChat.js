import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import { useSelector } from "react-redux";
import axios from "axios";
import ListMessage from "./Components/ListMessage.js/ListMessage";
import TypeMessage from "./Components/TypeMessage/TypeMessage";
import './AppChat.css'
import { LineOutlined } from '@ant-design/icons';

let socket;

function AppChat(props) {
  const ENDPOINT = process.env.REACT_APP_BASE_URL_SOCKET;
  const [messages, setMessages] = useState([]);
  const [openChat, setOpenChat] = useState(false)
  const { userInfo } = useSelector((state) => state.userSignin)
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(ENDPOINT);
    setSocket(newSocket);

    return () => newSocket.disconnect();
  }, []);

  useEffect(() => {
    if (!socket || !userInfo?._id) return;

    socket.emit('join_conversation', userInfo._id);

    socket.on('newMessage', (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      socket.off('newMessage');
    };
  }, [socket, userInfo]);

  useEffect(() => {
    const scrollMessage = () => {
      var element = document.querySelector(".chatuser-listmessage");
      element.scrollTop = element.scrollHeight;
    }
    if (openChat) {
      scrollMessage()
    }
  })

  const handleChatFormSubmit = async (message) => {
    if (!socket || !userInfo) return;

    const sender = userInfo.name;

    if (messages.length === 0) {
      socket.emit('create_conversation', userInfo);

      socket.on('response_room', async (conversation) => {
        const payload = {
          sender,
          message,
          idConversation: conversation._id,
        };
        const { data } = await axios.post(`${process.env.REACT_APP_BASE_URL_API}/chat/save`, payload);
        socket.emit('chat', data);
      });
    } else {
      const idConversation = messages[0].idConversation._id || messages[0].idConversation;
      const payload = {
        sender,
        message,
        idConversation,
      };
      const { data } = await axios.post(`${process.env.REACT_APP_BASE_URL_API}/chat/save`, payload);
      socket.emit('chat', data);
    }
  };


  return (
    <div className="appchat">

      {
        openChat ? '' : (
          <div className="openchat" onClick={() => setOpenChat(!openChat)}>
            Chat với nhân viên
          </div>
        )
      }

      {
        openChat ? (<div className="chatuser">
          <div className="chatuser-user">
            <span className="chatuser-user-name">Quản lý</span>
            <span className="chatuser-user-line" onClick={() => setOpenChat(!openChat)}><LineOutlined></LineOutlined></span>
          </div>

          {
            messages ? (<ListMessage messages={messages} user={userInfo}></ListMessage>) : ''
          }

          <TypeMessage onSubmit={handleChatFormSubmit} ></TypeMessage>

        </div>) : ''
      }
    </div>);
}

export default AppChat;
