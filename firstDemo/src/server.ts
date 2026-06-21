import {Server} from "socket.io";
import {GameRoom} from "./room.js";

const io =  new Server(3000,{cors:{origin:'*'}});
const room = new GameRoom(io);

io.on('connection',(socket) => {
    console.log('一名玩家连接了');
    room.addPlayer(socket.id);

    socket.on('move',(data:{x:number,y:number}) => {
        room.updatePlayers(socket.id,data.x,data.y);
        console.log(`玩家 ${socket.id} 移动到了:`, data);
    });

    socket.on('disconnect',() => {
        console.log('一名玩家断开连接了');
        room.removePlayer(socket.id);
    });
});

console.log('服务器启动成功');
