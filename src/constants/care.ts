import { Activity, Heart, Thermometer, Droplets, Wind, Gauge, Baby } from 'lucide-react';
import type { MetricKey } from '@/types/care';
// Immutable original supplied artwork: report assets remain independent of the public mother visual.
export const PDF_BANNER_URL = 'https://cdn-ai.onspace.ai/onspace/project/uploads/ZqokmK9iPJEQzBVWkJs8qD/file_0000000045b88211b02107c27239520f.png';
export const MOTHER_VISUAL_URL = 'https://cdn-ai.onspace.ai/onspace/project/uploads/S4Azq4fhQxCFRQCgwE8RF5/12aee716-5f0a-4b00-b5b7-2519fa4b632b.jpeg';
export const INSTAGRAM_URL = 'https://www.instagram.com/sainex_technologies?knvt=ZTRkcnB6dXFqaW15';
export const PARTNER_URL = 'https://sainextechnologies-fixed.vercel.app/';
export const METRICS: {key:MetricKey;name:string;tamil:string;unit:string;Icon:typeof Heart}[] = [
{key:'pulse',name:'Maternal Pulse',tamil:'தாயின் நாடித்துடிப்பு',unit:'BPM',Icon:Heart},
{key:'bp',name:'Blood Pressure',tamil:'இரத்த அழுத்தம்',unit:'mmHg',Icon:Gauge},
{key:'temperature',name:'Body Temperature',tamil:'உடல் வெப்பநிலை',unit:'°C',Icon:Thermometer},
{key:'glucose',name:'Blood Glucose',tamil:'இரத்த சர்க்கரை',unit:'mg/dL',Icon:Droplets},
{key:'respiratory',name:'Respiratory Rate',tamil:'சுவாச விகிதம்',unit:'breaths/min',Icon:Wind},
{key:'oxygen',name:'Oxygen Saturation (SpO₂)',tamil:'ஆக்சிஜன் செறிவு (SpO₂)',unit:'%',Icon:Activity},
{key:'baby',name:'Baby Vibration',tamil:'குழந்தை அசைவு மாதிரி',unit:'demo activity/min',Icon:Baby}
];
export const DEFAULT_THRESHOLDS:Record<MetricKey,[number,number]> = {pulse:[68,92],bp:[105,130],temperature:[36.2,37.3],glucose:[75,125],respiratory:[12,22],oxygen:[94,100],baby:[0,6]};
export const RECORD_CATEGORIES = ['Consultation','Weekly check-up','Blood Test Reports','CBC','Blood Group','Blood Glucose','Blood Pressure','Urine Test','Thyroid','Liver Function','Kidney Function','Ultrasound','Pregnancy Scan','Anomaly Scan','Growth Scan','NT Scan','Doppler','Fetal Monitoring','ECG','Prescription','Discharge Summary','Previous Pregnancy','Vaccination','Genetic Screening','Infection Screening','Diabetes Screening','Other'];
export const formatTime = (value:string) => new Date(value).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
export const formatDate = (value:string) => new Date(value).toLocaleString([], {dateStyle:'medium',timeStyle:'short'});
