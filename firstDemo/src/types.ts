/**
 * 数据类型
 */

export interface player {
    id:string,
    x:number,
    y:number,
}

// 定义服务端发往客户端的消息类型
export interface GameStateUpdate {
  t: number; // 时间戳，用于客户端做平滑处理
  players: player[];
}