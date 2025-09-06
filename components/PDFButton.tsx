'use client';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function PDFButton() {
  async function downloadPDF() {
    const ele = document.getElementById('dashboard-root');
    if (!ele) return;
    const canvas = await html2canvas(ele, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    // Compute dimensions to fit A4 while keeping aspect
    const pageWidth = 210;
    const pageHeight = 297;
    const imgWidth = pageWidth;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, Math.min(imgHeight, pageHeight));
    pdf.save('dashboard.pdf');
  }

  return (
    <button onClick={downloadPDF} className="btn btn-primary text-sm">Download PDF</button>
  );
}
