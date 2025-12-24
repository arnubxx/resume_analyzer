from transformers import AutoModelForCausalLM, AutoTokenizer
import torch


class LLMService:
    def __init__(self):
        self.model_name = "gpt2"  
        self.tokenizer=AutoTokenizer.from_pretrained(self.model_name)
        self.model=AutoModelForCausalLM.from_pretrained(self.model_name)    
        
        self.model.eval()
        
    def analyze_resume(self,resume_text:str)->str:
        prompt=f"""
        You are an expert HR professional.
        Analyze the following resume and provide:
        1. Candidate summary 
        2. Key skills 
        3. Strengths 
        4. Weaknesses 
        5. Suggestions for improvement 
        Resume: {resume_text} 
        Analysis: """
        
        inputs=self.tokenizer.encode(
            prompt,
            return_tensors="pt",
            truncation=True,
            max_length=1024
        )
        
        with torch.no_grad():
            outputs=self.model.generate(
                **inputs,
                max_length=1200,
                temparature=0.7,
                do_sample=True,
            )
            
        result=self.tokenizer.decode(
            outputs[0],
            skip_special_tokens=True
        )
        return result
    
    