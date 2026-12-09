export const brand = { name: 'NIRVA STUDIOS', tagline: 'Made to be experienced.' };
export const services = [
 { slug:'ai-video-generation', title:'Personalised AI video generation', text:'Custom AI-generated videos shaped around your ideas, stories and creative vision.', image:'photo-1470252649378-9c29740c9fa8', tag:'MADE PERSONAL' },
 { slug:'vfx', title:'VFX', text:'Polished visual effects that add atmosphere, impact and imagination to every frame.', image:'photo-1519608487953-e999c86e7455', tag:'VISUAL EFFECTS' },
 { slug:'editing', title:'Editing services', text:'Thoughtful pacing, precise cuts and a cinematic finish that bring your footage together.', image:'photo-1516035069371-29a1b244cc32', tag:'CUT WITH CARE' },
 { slug:'poster-making', title:'Poster making', text:'Striking poster artwork designed to give your film, event or idea a memorable first impression.', image:'photo-1492684223066-81342ee5ff30', tag:'MADE TO BE SEEN' }
];
export const projects = [
 { title:'A world of your own',kind:'Personal stories',category:'Personal',image:'photo-1500530855697-b586d89ba3ee',shape:'wide' },
 { title:'Where the light goes',kind:'Cinematic studies',category:'Cinematic',image:'photo-1470252649378-9c29740c9fa8',shape:'tall' },
 { title:'After the last train',kind:'Atmosphere & motion',category:'Cinematic',image:'photo-1519608487953-e999c86e7455',shape:'tall' },
 { title:'A little more colour',kind:'Short-form ideas',category:'Social',image:'photo-1492684223066-81342ee5ff30',shape:'wide' }
];
export const categories=['All','Personal','Cinematic','Social'];
export const photo=(id,w=1200)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;