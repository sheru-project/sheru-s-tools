import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib';
import imageCompression from 'browser-image-compression';
import * as pdfjsLib from 'pdfjs-dist';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import mammoth from 'mammoth';
import JSZip from 'jszip';
import { GoogleGenAI } from "@google/genai";

// Configure pdfjs worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export interface ToolProgress {
  status: 'idle' | 'processing' | 'success' | 'error';
  progress: number;
  message: string;
  resultUrl?: string;
  resultName?: string;
}

export interface ToolOptions {
  password?: string;
  resizePercent?: number;
  watermarkText?: string;
  chatMessage?: string;
}

export const processTool = async (
  toolId: string,
  files: File[],
  onProgress: (progress: ToolProgress) => void,
  options: ToolOptions = {}
) => {
  try {
    onProgress({ status: 'processing', progress: 10, message: 'Initializing...' });

    switch (toolId) {
      case 'merge-pdf':
        await mergePDF(files, onProgress);
        break;
      case 'split-pdf':
        await splitPDF(files[0], onProgress);
        break;
      case 'compress-pdf':
        await compressPDF(files[0], onProgress);
        break;
      case 'pdf-to-word':
        await pdfToWord(files[0], onProgress);
        break;
      case 'word-to-pdf':
        await wordToPDF(files[0], onProgress);
        break;
      case 'pdf-to-jpg':
        await pdfToImages(files[0], onProgress);
        break;
      case 'jpg-to-pdf':
        await imagesToPDF(files, onProgress);
        break;
      case 'pdf-lock':
        await lockPDF(files[0], options.password || '', onProgress);
        break;
      case 'pdf-unlock':
        await unlockPDF(files[0], options.password || '', onProgress);
        break;
      case 'rotate-pdf':
        await rotatePDF(files[0], onProgress);
        break;
      case 'jpg-to-png':
      case 'png-to-jpg':
      case 'webp-to-jpg':
      case 'convert-format':
        await convertImageFormat(files[0], toolId, onProgress);
        break;
      case 'resize-image':
        await resizeImage(files[0], options.resizePercent || 50, onProgress);
        break;
      case 'image-compressor':
        await compressImage(files[0], onProgress);
        break;
      case 'rotate-image':
        await rotateImage(files[0], onProgress);
        break;
      case 'crop-image':
        await cropImage(files[0], onProgress);
        break;
      case 'remove-background':
        await removeBackground(files[0], onProgress);
        break;
      case 'add-watermark':
        await addWatermark(files[0], options.watermarkText || "Sheru's Tools", onProgress);
        break;
      case 'summarize-pdf':
        await summarizePDF(files[0], onProgress);
        break;
      case 'chat-with-pdf':
        await chatWithPDF(files[0], options.chatMessage || '', onProgress);
        break;
      default:
        throw new Error(`Tool "${toolId}" is not yet implemented.`);
    }
  } catch (error) {
    console.error('Tool processing error:', error);
    onProgress({ 
      status: 'error', 
      progress: 0, 
      message: error instanceof Error ? error.message : 'An unknown error occurred.' 
    });
  }
};

// --- PDF Tools ---

async function mergePDF(files: File[], onProgress: (p: ToolProgress) => void) {
  const mergedPdf = await PDFDocument.create();
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    onProgress({ 
      status: 'processing', 
      progress: Math.round((i / files.length) * 80) + 10, 
      message: `Merging ${file.name}...` 
    });
    const pdfBytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedPdfBytes = await mergedPdf.save();
  const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDFs merged successfully!', 
    resultUrl: url, 
    resultName: 'merged_document.pdf' 
  });
}

async function splitPDF(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Loading PDF...' });
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  const pageCount = pdf.getPageCount();

  if (pageCount <= 1) {
    throw new Error('PDF only has one page. Nothing to split.');
  }

  onProgress({ status: 'processing', progress: 60, message: 'Splitting PDF into pages...' });
  const zip = new JSZip();
  
  for (let i = 0; i < pageCount; i++) {
    const newPdf = await PDFDocument.create();
    const [page] = await newPdf.copyPages(pdf, [i]);
    newPdf.addPage(page);
    const newPdfBytes = await newPdf.save();
    zip.file(`page_${i + 1}.pdf`, newPdfBytes);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(zipBlob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF split into individual pages successfully!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.pdf', '')}_split.zip` 
  });
}

async function rotatePDF(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Rotating PDF...' });
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  const pages = pdf.getPages();
  pages.forEach(page => {
    const rotation = page.getRotation().angle;
    page.setRotation(degrees(rotation + 90));
  });

  const rotatedPdfBytes = await pdf.save();
  const blob = new Blob([rotatedPdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF rotated successfully!', 
    resultUrl: url, 
    resultName: 'rotated_document.pdf' 
  });
}

async function compressPDF(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Compressing PDF...' });
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  
  // pdf-lib doesn't have advanced compression, but we can use object streams
  const compressedPdfBytes = await pdf.save({ 
    useObjectStreams: true,
    addDefaultPage: false
  });
  
  const blob = new Blob([compressedPdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF compressed successfully!', 
    resultUrl: url, 
    resultName: 'compressed_document.pdf' 
  });
}

async function lockPDF(file: File, password: string, onProgress: (p: ToolProgress) => void) {
  if (!password) throw new Error('Password is required to lock PDF.');
  
  onProgress({ status: 'processing', progress: 30, message: 'Locking PDF...' });
  const pdfBytes = await file.arrayBuffer();
  const pdf = await PDFDocument.load(pdfBytes);
  
  // Note: pdf-lib encryption is experimental and might not be in all versions
  // If it fails, we'll catch it.
  try {
    (pdf as any).encrypt({
      userPassword: password,
      ownerPassword: password,
      permissions: {
        printing: 'highResolution',
        modifying: true,
        copying: true,
        annotating: true,
        fillingForms: true,
        contentAccessibility: true,
        documentAssembly: true,
      },
    });
  } catch (e) {
    throw new Error('PDF encryption is not supported in this browser environment.');
  }

  const lockedPdfBytes = await pdf.save();
  const blob = new Blob([lockedPdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF locked successfully!', 
    resultUrl: url, 
    resultName: `locked_${file.name}` 
  });
}

async function unlockPDF(file: File, password: string, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Unlocking PDF...' });
  const pdfBytes = await file.arrayBuffer();
  try {
    const pdf = await PDFDocument.load(pdfBytes, { password } as any);
    onProgress({ status: 'processing', progress: 70, message: 'Saving unlocked PDF...' });
    const unlockedPdfBytes = await pdf.save();
    const blob = new Blob([unlockedPdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    onProgress({ 
      status: 'success', 
      progress: 100, 
      message: 'PDF unlocked successfully!', 
      resultUrl: url, 
      resultName: 'unlocked_document.pdf' 
    });
  } catch (error) {
    throw new Error('Invalid password or PDF is not encrypted.');
  }
}

async function pdfToWord(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 20, message: 'Loading PDF for Word conversion...' });
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageCount = pdf.numPages;
  
  const paragraphs: Paragraph[] = [];

  for (let i = 1; i <= pageCount; i++) {
    onProgress({ 
      status: 'processing', 
      progress: Math.round((i / pageCount) * 60) + 20, 
      message: `Extracting text from page ${i}...` 
    });
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    
    const lines: { [y: number]: string[] } = {};
    textContent.items.forEach((item: any) => {
      const y = Math.round(item.transform[5]);
      if (!lines[y]) lines[y] = [];
      lines[y].push(item.str);
    });

    const sortedY = Object.keys(lines).map(Number).sort((a, b) => b - a);
    
    sortedY.forEach(y => {
      const lineText = lines[y].join(' ');
      if (lineText.trim()) {
        paragraphs.push(new Paragraph({
          children: [new TextRun(lineText)],
        }));
      }
    });

    if (i < pageCount) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: "", break: 1 })],
      }));
    }
  }

  const doc = new Document({
    sections: [{
      children: paragraphs,
    }],
  });

  onProgress({ status: 'processing', progress: 90, message: 'Generating Word document...' });
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF converted to Word successfully!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.pdf', '')}.docx` 
  });
}

async function wordToPDF(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 20, message: 'Reading Word document...' });
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const text = result.value;

  onProgress({ status: 'processing', progress: 50, message: 'Generating PDF...' });
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  
  const lines = text.split('\n');
  let page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const fontSize = 12;
  const margin = 50;
  let y = height - margin;

  for (const line of lines) {
    if (y < margin + fontSize) {
      page = pdfDoc.addPage();
      y = height - margin;
    }
    page.drawText(line, {
      x: margin,
      y,
      size: fontSize,
      font,
      color: rgb(0, 0, 0),
    });
    y -= fontSize * 1.2;
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Word converted to PDF successfully!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.docx', '').replace('.doc', '')}.pdf` 
  });
}

async function pdfToImages(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 20, message: 'Loading PDF for conversion...' });
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageCount = pdf.numPages;
  const zip = new JSZip();

  for (let i = 1; i <= pageCount; i++) {
    onProgress({ 
      status: 'processing', 
      progress: Math.round((i / pageCount) * 70) + 20, 
      message: `Converting page ${i} to image...` 
    });
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    if (!context) throw new Error('Canvas context not available.');

    await page.render({ 
      canvasContext: context, 
      viewport: viewport 
    } as any).promise;
    
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
    if (blob) {
      zip.file(`page_${i}.jpg`, blob);
    }
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(zipBlob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF pages converted to images successfully!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.pdf', '')}_images.zip` 
  });
}

async function imagesToPDF(files: File[], onProgress: (p: ToolProgress) => void) {
  const pdfDoc = await PDFDocument.create();
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    onProgress({ 
      status: 'processing', 
      progress: Math.round((i / files.length) * 80) + 10, 
      message: `Adding image ${file.name}...` 
    });
    const imgBytes = await file.arrayBuffer();
    let img;
    try {
      const type = file.type.toLowerCase();
      if (type === 'image/jpeg' || type === 'image/jpg') {
        img = await pdfDoc.embedJpg(imgBytes);
      } else if (type === 'image/png') {
        img = await pdfDoc.embedPng(imgBytes);
      } else {
        try {
          img = await pdfDoc.embedJpg(imgBytes);
        } catch {
          img = await pdfDoc.embedPng(imgBytes);
        }
      }

      const page = pdfDoc.addPage([img.width, img.height]);
      page.drawImage(img, {
        x: 0,
        y: 0,
        width: img.width,
        height: img.height,
      });
    } catch (e) {
      console.warn(`Could not embed image ${file.name}:`, e);
    }
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Images converted to PDF!', 
    resultUrl: url, 
    resultName: 'images_to_pdf.pdf' 
  });
}

// --- Image Tools ---

async function compressImage(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Compressing image...' });
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true
  };
  const compressedFile = await imageCompression(file, options);
  const url = URL.createObjectURL(compressedFile);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Image compressed successfully!', 
    resultUrl: url, 
    resultName: `compressed_${file.name}` 
  });
}

async function convertImageFormat(file: File, toolId: string, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Converting format...' });
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  ctx?.drawImage(img, 0, 0);

  let mimeType = 'image/jpeg';
  let extension = 'jpg';

  if (toolId === 'jpg-to-png') {
    mimeType = 'image/png';
    extension = 'png';
  } else if (toolId === 'png-to-jpg' || toolId === 'webp-to-jpg' || toolId === 'convert-format') {
    mimeType = 'image/jpeg';
    extension = 'jpg';
  }

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mimeType, 0.9));
  if (!blob) throw new Error('Conversion failed.');

  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Format converted successfully!', 
    resultUrl: url, 
    resultName: `converted_${file.name.split('.')[0]}.${extension}` 
  });
}

async function resizeImage(file: File, percent: number, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Resizing image...' });
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  const scale = percent / 100;
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  const ctx = canvas.getContext('2d');
  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, file.type, 0.9));
  if (!blob) throw new Error('Resize failed.');

  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: `Image resized to ${percent}% successfully!`, 
    resultUrl: url, 
    resultName: `resized_${file.name}` 
  });
}

async function rotateImage(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Rotating image...' });
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.height;
  canvas.height = img.width;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
  }

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, file.type, 0.9));
  if (!blob) throw new Error('Rotation failed.');

  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Image rotated 90°!', 
    resultUrl: url, 
    resultName: `rotated_${file.name}` 
  });
}

async function cropImage(file: File, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Cropping image...' });
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  const size = Math.min(img.width, img.height);
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx?.drawImage(img, (img.width - size) / 2, (img.height - size) / 2, size, size, 0, 0, size, size);

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, file.type, 0.9));
  if (!blob) throw new Error('Crop failed.');

  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Image cropped to center square!', 
    resultUrl: url, 
    resultName: `cropped_${file.name}` 
  });
}

async function removeBackground(file: File, onProgress: (p: ToolProgress) => void) {
  const apiKey = process.env.REMOVE_BG_API_KEY;
  if (!apiKey) {
    throw new Error('Remove Background requires an API key. Please add REMOVE_BG_API_KEY to your environment variables.');
  }

  onProgress({ status: 'processing', progress: 30, message: 'Removing background via AI...' });
  
  const formData = new FormData();
  formData.append('image_file', file);
  formData.append('size', 'auto');

  const response = await fetch('https://api.remove.bg/v1.0/removebg', {
    method: 'POST',
    headers: {
      'X-Api-Key': apiKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.[0]?.title || 'Failed to remove background.');
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Background removed successfully!', 
    resultUrl: url, 
    resultName: `no_bg_${file.name.split('.')[0]}.png` 
  });
}

async function addWatermark(file: File, text: string, onProgress: (p: ToolProgress) => void) {
  onProgress({ status: 'processing', progress: 30, message: 'Adding watermark...' });
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0);
    ctx.font = `${Math.round(img.width / 20)}px Arial`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  }

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, file.type, 0.9));
  if (!blob) throw new Error('Watermark failed.');

  const url = URL.createObjectURL(blob);
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'Watermark added!', 
    resultUrl: url, 
    resultName: `watermarked_${file.name}` 
  });
}

// --- Helpers ---

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function summarizePDF(file: File, onProgress: (p: ToolProgress) => void) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Summarize PDF requires a Gemini API key. Please add GEMINI_API_KEY to your environment variables.');
  }

  onProgress({ status: 'processing', progress: 20, message: 'Extracting text from PDF...' });
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    fullText += textContent.items.map((item: any) => (item as any).str).join(' ') + "\n";
  }

  onProgress({ status: 'processing', progress: 50, message: 'Summarizing with AI...' });
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Summarize the following text from a PDF document. Provide a concise summary with key points:\n\n${fullText.substring(0, 30000)}`,
  });

  const summary = response.text;
  const blob = new Blob([summary || ''], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'PDF summarized successfully!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.pdf', '')}_summary.txt` 
  });
}

async function chatWithPDF(file: File, message: string, onProgress: (p: ToolProgress) => void) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Chat with PDF requires a Gemini API key. Please add GEMINI_API_KEY to your environment variables.');
  }

  if (!message) {
    throw new Error('Please enter a question or message to chat with the PDF.');
  }

  onProgress({ status: 'processing', progress: 20, message: 'Extracting text from PDF...' });
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    fullText += textContent.items.map((item: any) => (item as any).str).join(' ') + "\n";
  }

  onProgress({ status: 'processing', progress: 50, message: 'Asking AI...' });
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an AI assistant helping a user with a PDF document. Here is the text from the document:\n\n${fullText.substring(0, 30000)}\n\nUser Question: ${message}`,
  });

  const answer = response.text;
  const blob = new Blob([answer || ''], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  onProgress({ 
    status: 'success', 
    progress: 100, 
    message: 'AI answered your question!', 
    resultUrl: url, 
    resultName: `${file.name.replace('.pdf', '')}_answer.txt` 
  });
}
