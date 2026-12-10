import axios from 'axios';
import { Button } from '../components/ui/button'
import { Textarea } from '../components/ui/textarea'
import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm';

const AIChat = () => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');

    const API = 'https://full-stack-aot0.onrender.com';

    const getAnswer = async(e) =>{
        e.preventDefault();
        setAnswer('');
        try{
            const response = await axios.post(`${API}/chat/openrouter`,{question});
            setAnswer(response.data.message);
        }catch(err){
            console.log(err);
        }
        setQuestion('');
    }
  return (
    <div>
      <form>
        <h1>AI Chat</h1>
        <Textarea 
            placeholder = "Enter the Question..."
            value = {question}
            onChange={(e)=>setQuestion(e.target.value)}>
        </Textarea>

        <Button onClick={(e)=>getAnswer(e)}>Send🚀</Button>
      </form>
      { answer && 
      <div>
        <h1>AI - Response</h1>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
      </div>}
    </div>
  )
}

export default AIChat