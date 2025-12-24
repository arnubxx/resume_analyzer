import PYPDF2
from io import BytesIO

def extract_text_from_pdf(file_bytes: bytes) -> str:
    text=""
    
    pdf_file = BytesIO(file_bytes)
    reader = PYPDF2.PdfReader(pdf_file)
    for page in reader.pages:
        text += page.extract_text() 
        
        if page_text:
            text += page_text + "\n"
            
    return text.strip()

