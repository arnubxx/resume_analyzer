from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.pdf_parser import extract_text_from_pdf
from app.models.schemas import ResumeTextRequest

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


@router.post("/upload")
async def upload_resume_pdf(file: UploadFile = File(...)):
    
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    file_bytes = await file.read()
    extracted_text = extract_text_from_pdf(file_bytes)

    if not extracted_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from the PDF"
        )

    return {
        "filename": file.filename,
        "extracted_text": extracted_text
    }


@router.post("/text")
async def upload_resume_text(request: ResumeTextRequest):
    """
    Accept resume as plain text.
    """
    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Resume text cannot be empty"
        )

    return {
        "filename": None,
        "extracted_text": request.text
    }
