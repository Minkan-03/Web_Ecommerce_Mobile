import { Server } from 'socket.io';

const initSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL,
            methods: ["GET", "POST"]
        }
    });

    let users = [];

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // Xử lý khi user join conversation
        socket.on('join_conversation', (userId) => {
            const user = { userId, socketId: socket.id };
            const existingUser = users.find(u => u.userId === userId);
            if (!existingUser) {
                users.push(user);
            }
            console.log('Users connected:', users);
        });

        // Xử lý khi admin join conversation
        socket.on('admin_join_conversation', (conversationId) => {
            socket.join(conversationId);
            console.log('Admin joined conversation:', conversationId);
        });

        // Xử lý chat message
        socket.on('chat', (message) => {
            console.log('New message:', message);
            
            // Gửi tin nhắn đến room cụ thể
            io.to(message.idConversation).emit('newMessage', message);
            
            // Cập nhật last message cho admin
            io.emit('lastMessage', {
                idConversation: message.idConversation,
                lastMessage: message.message,
                sender: message.sender
            });
        });

        // Xử lý disconnect
        socket.on('disconnect', () => {
            users = users.filter(user => user.socketId !z== socket.id);
            console.log('User disconnected:', socket.id);
        });
    });
};

export default initSocket; 