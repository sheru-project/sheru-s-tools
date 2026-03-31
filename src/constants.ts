import { 
  Combine, 
  Scissors, 
  FileArchive, 
  FileText, 
  FileImage, 
  Lock, 
  Unlock, 
  RotateCw, 
  Image as ImageIcon, 
  Maximize, 
  Crop, 
  Eraser, 
  Stamp, 
  RefreshCw,
  Sparkles,
  MessageSquare
} from 'lucide-react';

export const toolsData = [
  {
    id: 'merge-pdf',
    title: 'Merge PDF',
    description: 'Combine multiple PDF files into one single document in seconds. Perfect for organizing reports or portfolios.',
    icon: Combine,
    link: '/tools/merge-pdf'
  },
  {
    id: 'split-pdf',
    title: 'Split PDF',
    description: 'Extract specific pages from your PDF or split one PDF into multiple files easily and quickly.',
    icon: Scissors,
    link: '/tools/split-pdf'
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    description: 'Reduce the file size of your PDF documents without losing quality. Ideal for email attachments.',
    icon: FileArchive,
    link: '/tools/compress-pdf'
  },
  {
    id: 'pdf-to-word',
    title: 'PDF to Word',
    description: 'Convert your PDF files into editable Word documents with high accuracy and formatting retention.',
    icon: FileText,
    link: '/tools/pdf-to-word'
  },
  {
    id: 'word-to-pdf',
    title: 'Word to PDF',
    description: 'Transform your Microsoft Word documents into professional PDF files instantly.',
    icon: FileText,
    link: '/tools/word-to-pdf'
  },
  {
    id: 'pdf-to-jpg',
    title: 'PDF to JPG',
    description: 'Extract images from your PDF or convert each page into a high-quality JPG image.',
    icon: FileImage,
    link: '/tools/pdf-to-jpg'
  },
  {
    id: 'jpg-to-pdf',
    title: 'JPG to PDF',
    description: 'Convert your JPG, PNG, or BMP images into a single PDF document with ease.',
    icon: FileImage,
    link: '/tools/jpg-to-pdf'
  },
  {
    id: 'pdf-unlock',
    title: 'PDF Unlock',
    description: 'Remove passwords and restrictions from your PDF files to access them freely.',
    icon: Unlock,
    link: '/tools/pdf-unlock'
  },
  {
    id: 'pdf-lock',
    title: 'PDF Lock',
    description: 'Secure your PDF documents by adding a strong password and encryption.',
    icon: Lock,
    link: '/tools/pdf-lock'
  },
  {
    id: 'rotate-pdf',
    title: 'Rotate PDF',
    description: 'Rotate your PDF pages permanently. Fix upside-down or sideways documents in a click.',
    icon: RotateCw,
    link: '/tools/rotate-pdf'
  },
  {
    id: 'jpg-to-png',
    title: 'JPG to PNG',
    description: 'Convert JPG images to PNG format to support transparency and better quality.',
    icon: ImageIcon,
    link: '/tools/jpg-to-png'
  },
  {
    id: 'png-to-jpg',
    title: 'PNG to JPG',
    description: 'Convert PNG images to JPG format to reduce file size for web use.',
    icon: ImageIcon,
    link: '/tools/png-to-jpg'
  },
  {
    id: 'webp-to-jpg',
    title: 'WebP to JPG',
    description: 'Convert modern WebP images to the widely compatible JPG format.',
    icon: RefreshCw,
    link: '/tools/webp-to-jpg'
  },
  {
    id: 'resize-image',
    title: 'Resize Image',
    description: 'Change the dimensions of your images by pixels or percentage without distortion.',
    icon: Maximize,
    link: '/tools/resize-image'
  },
  {
    id: 'crop-image',
    title: 'Crop Image',
    description: 'Cut out unwanted parts of your images with our easy-to-use cropping tool.',
    icon: Crop,
    link: '/tools/crop-image'
  },
  {
    id: 'rotate-image',
    title: 'Rotate Image',
    description: 'Rotate your photos and graphics to the perfect orientation.',
    icon: RotateCw,
    link: '/tools/rotate-image'
  },
  {
    id: 'image-compressor',
    title: 'Image Compressor',
    description: 'Compress JPG, PNG, and SVG images to save space while maintaining visual clarity.',
    icon: FileArchive,
    link: '/tools/image-compressor'
  },
  {
    id: 'remove-background',
    title: 'Remove Background',
    description: 'Automatically remove the background from any image using AI-powered technology.',
    icon: Eraser,
    link: '/tools/remove-background'
  },
  {
    id: 'add-watermark',
    title: 'Add Watermark',
    description: 'Protect your images by adding text or image watermarks with custom opacity.',
    icon: Stamp,
    link: '/tools/add-watermark'
  },
  {
    id: 'convert-format',
    title: 'Convert Image Format',
    description: 'Batch convert images between JPG, PNG, WebP, GIF, and BMP formats.',
    icon: RefreshCw,
    link: '/tools/convert-format'
  },
  {
    id: 'summarize-pdf',
    title: 'Summarize PDF',
    description: 'Get a concise summary of your PDF documents using AI. Save time and get the key points instantly.',
    icon: Sparkles,
    link: '/tools/summarize-pdf'
  },
  {
    id: 'chat-with-pdf',
    title: 'Chat with PDF',
    description: 'Ask questions and interact with your PDF documents using AI. Get answers and insights directly from your files.',
    icon: MessageSquare,
    link: '/tools/chat-with-pdf'
  }
];
