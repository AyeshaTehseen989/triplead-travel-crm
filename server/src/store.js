let memoryLeads = [
 { _id:'ld_101', name:'Riya Sharma', email:'riya@example.com', phone:'+91 98765 43210', source:'Instagram', trip:'Spiti Valley Escape', travellers:2, budget:38000, status:'Qualified', nextFollowUp:new Date(Date.now()+86400000).toISOString(), notes:'Interested in October departure. Asked about homestays.', createdAt:new Date(Date.now()-3600000).toISOString() },
 { _id:'ld_102', name:'Karan Mehta', email:'karan@example.com', phone:'+91 99887 76655', source:'WhatsApp', trip:'Kedarkantha Winter Trek', travellers:1, budget:12500, status:'Contacted', nextFollowUp:new Date(Date.now()+7200000).toISOString(), notes:'Send packing checklist and payment link.', createdAt:new Date(Date.now()-7200000).toISOString() },
 { _id:'ld_103', name:'Ananya Iyer', email:'ananya@example.com', phone:'+91 91234 56780', source:'Meta Ads', trip:'Meghalaya Monsoon Trails', travellers:4, budget:52000, status:'New', nextFollowUp:null, notes:'Lead from the monsoon campaign.', createdAt:new Date(Date.now()-86400000).toISOString() },
 { _id:'ld_104', name:'Farhan Ali', email:'farhan@example.com', phone:'+91 90000 12345', source:'Website', trip:'Gokarna Coastal Retreat', travellers:2, budget:18000, status:'Booked', nextFollowUp:null, notes:'Advance received. Balance due 10 days before departure.', createdAt:new Date(Date.now()-172800000).toISOString() }
];
export const memoryStore={all:()=>[...memoryLeads].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)),get:id=>memoryLeads.find(x=>x._id===id),add:data=>{const item={_id:`ld_${Date.now()}_${Math.floor(Math.random()*1000)}`,createdAt:new Date().toISOString(),...data};memoryLeads.unshift(item);return item;},update:(id,data)=>{const i=memoryLeads.findIndex(x=>x._id===id);if(i<0)return null;memoryLeads[i]={...memoryLeads[i],...data};return memoryLeads[i];},remove:id=>{const n=memoryLeads.length;memoryLeads=memoryLeads.filter(x=>x._id!==id);return n!==memoryLeads.length;}};

let mongoModel=null;
export async function connectDatabase(uri){if(!uri)return false;const mongoose=(await import('mongoose')).default;await mongoose.connect(uri);const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},email:String,phone:String,source:{type:String,enum:['Instagram','WhatsApp','Website','Meta Ads','Referral']},trip:{type:String,required:true},travellers:{type:Number,min:1},budget:{type:Number,min:0},status:{type:String,enum:['New','Contacted','Qualified','Booked','Lost'],default:'New'},nextFollowUp:Date,notes:String},{timestamps:true});mongoModel=mongoose.models.Lead||mongoose.model('Lead',schema);return true;}
export const dataStore={
 all:async()=>mongoModel?mongoModel.find().sort({createdAt:-1}).lean():memoryStore.all(),
 add:async data=>mongoModel?mongoModel.create(data):memoryStore.add(data),
 update:async(id,data)=>mongoModel?mongoModel.findByIdAndUpdate(id,data,{new:true,runValidators:true}):memoryStore.update(id,data),
 remove:async id=>mongoModel?Boolean(await mongoModel.findByIdAndDelete(id)):memoryStore.remove(id),
 mode:()=>mongoModel?'mongodb':'demo-memory'
};
