import records from './page-revisions.json';
type Revision={updatedAt:string;hash:string};
export function modifiedAt(path:string):string|undefined {
  return (records as Record<string,Revision>)[path]?.updatedAt;
}
export function displayModifiedAt(value:string){
  return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value));
}
