import type { Metadata } from 'next';
import '../styles/globals.css';
import { ThemeProvider } from '../components/ThemeProvider';
export const metadata: Metadata = {
 title: 'Abhishek | Salesforce Administrator & Developer',
 description: 'Abhishek — Salesforce Administrator and Developer building business-focused CRM solutions, automation, and modern web applications.',
 keywords: ['Salesforce Administrator','Salesforce Developer','Apex','LWC','Flows','SOQL','Bengaluru','Next.js'],
 authors:[{name:'Abhishek'}],
 openGraph:{title:'Abhishek | Salesforce Administrator & Developer',description:'Salesforce administration, development and full-stack engineering.',type:'website'}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" data-theme="dark"><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
