import {StreamChat} from "stream-chat";


export const apikey=process.env.STREAM_API_KEY as string;
export const apisecretkey=process.env.STREAM_API_SECRECT as string;

if(!apikey || !apisecretkey){
    throw new Error("Missing required environment variables for api keys")
}

export const serverClient =new StreamChat(apikey, apisecretkey);
