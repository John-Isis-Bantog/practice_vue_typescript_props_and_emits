export interface Task{
    id:string;
    title:string;
    done:boolean;
}
export type  filter="all"|"todo"|"done";