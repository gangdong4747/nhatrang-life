'use client';

import { useRef, useState } from 'react';

export function CopyAddress({address}:{address:string}) {
  const [state,setState]=useState<'idle'|'copied'|'manual'>('idle');
  const input=useRef<HTMLInputElement>(null);
  async function copy(){
    try {
      if(!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(address);
      setState('copied');
    } catch {
      setState('manual');
    }
  }
  return <div className="copy-address">
    <div className="copy-address-row"><span className="venue-address">{address}</span><button type="button" onClick={copy} aria-label="주소 복사">{state==='copied'?'✓ 복사 완료':'주소 복사'}</button></div>
    <span className="sr-only" role="status">{state==='copied'?'주소를 복사했습니다.':''}</span>
    {state==='manual'&&<div className="copy-manual"><label>주소를 길게 누르거나 선택해서 복사해 주세요.<input ref={input} readOnly value={address} aria-label="직접 복사할 주소" onFocus={e=>e.currentTarget.select()}/></label></div>}
  </div>;
}
