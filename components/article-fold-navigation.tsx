'use client';
import {useEffect} from 'react';

export function ArticleFoldNavigation(){
 useEffect(()=>{
  const openTarget=(hash:string)=>{
   if(!hash)return;
   let target:HTMLElement|null=null;try{target=document.getElementById(decodeURIComponent(hash.slice(1)))}catch{return;}
   const fold=target?.closest('details');if(fold)fold.open=true;
  };
  const clicked=(event:MouseEvent)=>{
   const anchor=event.target instanceof Element?event.target.closest('.draft-toc a'):null;
   if(anchor instanceof HTMLAnchorElement)openTarget(anchor.hash);
  };
  const changed=()=>openTarget(location.hash);
  changed();document.addEventListener('click',clicked);window.addEventListener('hashchange',changed);
  return()=>{document.removeEventListener('click',clicked);window.removeEventListener('hashchange',changed);};
 },[]);
 return null;
}
