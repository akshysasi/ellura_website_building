export const brand = { name: 'FRAME11', tagline: 'Your imagination. Our creation.' };
export const services = [
 { title:'Personalized AI videos', text:'A one-of-a-kind film shaped around the people, places and details that matter to you.', image:'photo-1470252649378-9c29740c9fa8', tag:'MADE PERSONAL' },
 { title:'Cinematic storytelling', text:'A bigger canvas for your story. Thoughtful direction, striking imagery and a feeling that stays.', image:'photo-1519608487953-e999c86e7455', tag:'A STORY, BEAUTIFULLY TOLD' },
 { title:'Social films', text:'Scroll-stopping short-form videos with a distinctive look and a clear point of view.', image:'photo-1516035069371-29a1b244cc32', tag:'MADE TO MOVE' },
 { title:'Moments worth keeping', text:'Turn a milestone, a memory or a heartfelt message into something you can revisit.', image:'photo-1470252649378-9c29740c9fa8', tag:'KEEP THIS MOMENT' },
 { title:'Something entirely yours', text:'Have a wonderfully specific idea? We love finding the right way to bring it to life.', image:'photo-1470225620780-dba8ba36b745', tag:'LET’S MAKE IT' }
];
export const projects = [
 { title:'A world of your own',kind:'Personal stories',category:'Personal',image:'photo-1500530855697-b586d89ba3ee',shape:'wide' },
 { title:'Where the light goes',kind:'Cinematic studies',category:'Cinematic',image:'photo-1470252649378-9c29740c9fa8',shape:'tall' },
 { title:'After the last train',kind:'Atmosphere & motion',category:'Cinematic',image:'photo-1519608487953-e999c86e7455',shape:'tall' },
 { title:'A little more colour',kind:'Short-form ideas',category:'Social',image:'photo-1492684223066-81342ee5ff30',shape:'wide' }
];
export const categories=['All','Personal','Cinematic','Social'];
export const photo=(id,w=1200)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
