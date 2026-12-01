const photo=(id,w=1100)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=88`;

export const menCategories=['T-Shirts','Shirts','Jeans','Trousers','Jackets','Sneakers','Watches','Accessories'];
export const womenCategories=['Dresses','Tops','Jeans','Ethnic Wear','Footwear','Bags','Jewellery','Accessories'];

export const collections=[
  {slug:'minimal-essentials',index:'01',title:'Minimal Essentials',label:'THE EVERYDAY EDIT',description:'Quiet forms, considered layers, and the pieces that earn their place.',image:photo('photo-1490481651871-ab68de25d43d')},
  {slug:'urban-streetwear',index:'02',title:'Urban Streetwear',label:'CITY / UNIFORM',description:'Utility, movement, and a little defiance in the details.',image:photo('photo-1523398002811-999ca8dec234')},
  {slug:'old-money-aesthetic',index:'03',title:'Old Money Aesthetic',label:'A STUDY IN RESTRAINT',description:'Soft structure, enduring materials, and a less-is-more sensibility.',image:photo('photo-1598033129183-c4f50c736f10')},
  {slug:'everyday-casual',index:'04',title:'Everyday Casual',label:'OFF-DUTY NOTES',description:'The familiar favorites, revised for right now.',image:photo('photo-1483985988355-763728e1935b')},
  {slug:'office-edit',index:'05',title:'Office Edit',label:'WORK / IN PROGRESS',description:'A more personal take on getting dressed for the day.',image:photo('photo-1485230895905-ec40ba36b9bc')},
  {slug:'weekend-fits',index:'06',title:'Weekend Fits',label:'TAKE IT SLOW',description:'Easy layers and relaxed shapes for time well spent.',image:photo('photo-1515886657613-9f3515b0c78f')},
  {slug:'winter-collection',index:'07',title:'Winter Collection',label:'COLD WEATHER, WARM LAYERS',description:'Texture-rich outerwear and considered layers for colder days.',image:photo('photo-1544923246-77307dd654cb')},
  {slug:'festive-edit',index:'08',title:'Festive Edit',label:'OCCASION / AFTER DARK',description:'A polished edit for nights that call for a little more.',image:photo('photo-1515886657613-9f3515b0c78f')},
];
