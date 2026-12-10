// SIMULATION ONLY. No networking, GPIO, fuel, ignition or hardware interface.
export class HeaterSimulator {
  constructor(id) { this.id=id; this.on=false; this.level=4; this.mode='manual'; this.target=72; this.room=68; this.schedule={enabled:false,start:'04:00',stop:'08:00'}; this.lastMinute=null; }
  command(c) {
    if(c.type==='power' && typeof c.value==='boolean') this.on=c.value;
    else if(c.type==='level' && Number.isInteger(c.value)&&c.value>=1&&c.value<=10) this.level=c.value;
    else if(c.type==='mode' && ['manual','thermostat'].includes(c.value)) this.mode=c.value;
    else if(c.type==='target' && Number.isInteger(c.value)&&c.value>=55&&c.value<=85) this.target=c.value;
    else if(c.type==='schedule' && typeof c.value?.enabled==='boolean' && [c.value.start,c.value.stop].every(s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) && c.value.start!==c.value.stop) this.schedule={...c.value};
    else throw new Error('Invalid simulated command');
    return this.snapshot();
  }
  tick(clock) { const s=this.schedule; if(s.enabled && clock!==this.lastMinute) { if(clock===s.start)this.on=true; if(clock===s.stop)this.on=false; } this.lastMinute=clock; const heating=this.on&&(this.mode==='manual'||this.room<this.target); this.room=Math.max(45,Math.min(90,this.room+(heating?0.15*(this.mode==='manual'?this.level:5):-0.1))); return this.snapshot(); }
  snapshot(){return {simulation:true,id:this.id,on:this.on,level:this.level,mode:this.mode,target:this.target,room:Math.round(this.room*10)/10,schedule:{...this.schedule}};}
}
