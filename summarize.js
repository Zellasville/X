import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req,res){

const {text} = req.body;

try{

const response = await client.chat.completions.create({
model:"gpt-4o-mini",
messages:[
{
role:"system",
content:"أنت مساعد طالب تلخص الدروس بشكل بسيط وتضع نقاط مهمة"
},
{
role:"user",
content:"لخص هذا النص:\n"+text
}
]
});

res.status(200).json({
result:response.choices[0].message.content
});

}catch(e){

res.status(500).json({result:"صار خطأ في AI 💀"});

}

}