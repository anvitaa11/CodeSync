import {api,DEMO} from './api';
export interface ExecuteRequest{language:string;code:string;input:string}
export interface ExecuteResponse{output:string}
export async function execute(req:ExecuteRequest):Promise<ExecuteResponse>{
  if(DEMO)return {output:`[Demo mode] Code was NOT executed.\n${req.language}, ${req.code.split('\n').length} lines, ${req.input.length} input characters.`};
  return (await api.post<ExecuteResponse>('/code/execute',req)).data;
}
