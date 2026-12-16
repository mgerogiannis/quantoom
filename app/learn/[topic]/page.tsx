import { notFound } from 'next/navigation';
import { getLesson,lessons } from '@/lib/curriculum';
import LessonPage from '@/components/learning/LessonPage';
export const dynamicParams = false;
export const generateStaticParams = () => lessons.map(l=>({topic:l.id}));
export async function generateMetadata({params}:{params:Promise<{topic:string}>}){
 const {topic}=await params,l=getLesson(topic);
 return {title:l?`${l.title.en} | Quantoom`:'Quantoom',description:l?.definition.en.replace(/\$/g,'')};
}
export default async function Page({params}:{params:Promise<{topic:string}>}){
 const {topic}=await params,l=getLesson(topic);if(!l)notFound();return <LessonPage key={topic} lesson={l}/>;
}
