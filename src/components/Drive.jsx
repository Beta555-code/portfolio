import {useEffect,useRef,useState} from 'react'
import {FiRotateCcw, FiPlay, FiPause, FiLayers} from 'react-icons/fi'
import gearPoster from '../assets/gear-poster.webp'
const labels=[
 ['Spur gear assembly','Drag to rotate or select a part'],
 ['36T · Output gear','The larger wheel turns at half the input speed.'],
 ['18T · Drive pinion','The input teeth drive the larger gear in reverse.'],
 ['24T · Auxiliary gear','This wheel turns at ¾ of the input speed.'],
 ['Hub & bore','The bore locates the gear on its shaft.']
]
export default function Drive(){
 const root=useRef(), scene=useRef()
 const [part,select]=useState(0),[ready,setReady]=useState(false)
 const [exploded,explode]=useState(false)
 const [paused,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{
 let disposed=false
 import('./mechanism').then(({mount})=>{
 if(disposed)return
 scene.current=mount(root.current,select,()=>setReady(false),()=>{
 if(!disposed)setReady(true)
 })
 }).catch(()=>{if(!disposed)setReady(false)})
 return ()=>{disposed=true;scene.current?.dispose()}
 },[])
 useEffect(()=>{scene.current?.pause(paused)},[paused,ready])
 return <figure className="drive">

 {!ready&&<img className="backup" src={gearPoster} alt="Spur gear assembly"/>}
 <div className="viewport" style={{visibility:ready?'visible':'hidden'}} ref={root} aria-label="Interactive spur gear train"/>
 {ready&&<figcaption>
 <div><b>{labels[part][0]}</b><small>{labels[part][1]}</small></div>
 <button aria-label={paused?'Play rotation':'Pause rotation'} onClick={()=>pause(!paused)}>{paused?<FiPlay/>:<FiPause/>}</button>
 <button title="Exploded view" aria-label="Exploded view" aria-pressed={exploded} onClick={()=>{scene.current.explode(!exploded);explode(!exploded)}}><FiLayers/></button>
 <button aria-label="Reset rotation" onClick={()=>{scene.current.reset();scene.current.explode(false);explode(false)}}><FiRotateCcw/></button>
 </figcaption>}
 </figure>
}
