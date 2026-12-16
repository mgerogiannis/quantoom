import katex from 'katex';
export function MathText({value, block=false}: {value: string; block?: boolean}) {
  return <span className={block?'math-display':'math-inline'} dangerouslySetInnerHTML={{__html:katex.renderToString(value,{displayMode:block,throwOnError:false,trust:false,strict:'ignore',output:'htmlAndMathml'})}}/>;
}
export function Prose({text}: {text:string}) {
  return <>{text.split(/(\$[^$]+\$)/g).map((part,i)=>part.startsWith('$')&&part.endsWith('$')?<MathText key={i} value={part.slice(1,-1)}/>:<span key={i}>{part}</span>)}</>;
}
