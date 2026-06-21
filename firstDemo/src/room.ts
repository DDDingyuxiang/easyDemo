/**
 * 房间类
 */
import type { player } from "./types.js";
import {Server} from "socket.io";

export class GameRoom {
    private players:Map<string,player> = new Map();
    private io:Server;
    private tickrate:number = 20;

    constructor(io:Server){
        this.io = io;
        this.startGameLoop();
    }

    // 添加玩家
    addPlayer(id:string){
        this.players.set(id,{id:id,x:0,y:0});
    }

    // 更新玩家位置
    updatePlayers(id:string,x:number,y:number){
        const player = this.players.get(id);
        if(player){
            player.x = x;
            player.y = y;
        }
    }

    // 移除玩家
    removePlayer(id: string) {
        this.players.delete(id);
    }

    // 开始游戏循环
    // 每个循环发送一次游戏状态更新
    private startGameLoop(){
        setInterval(() => {
            if(this.players.size === 0){
                return;
            }
            const payload = {
                t:Date.now(),
                players:Array.from(this.players.values())
            }

            this.io.emit('sync',payload);
        }, 1000/this.tickrate);
    }
    
}
