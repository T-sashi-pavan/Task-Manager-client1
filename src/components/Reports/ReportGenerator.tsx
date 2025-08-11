import React from 'react';
import { Task } from '../../services/apiService';
import { Download, FileText } from 'lucide-react';
import { format } from 'date-fns';
import jsPDF from 'jspdf';

interface TimeSession {
  id: string;
  taskId: string;
  startTime: string;
  endTime?: string;
  duration: number;
  userId: string;
}

interface ReportGeneratorProps {
  tasks: Task[];
  sessions: TimeSession[];
  dateRange: { start: Date; end: Date };
  reportType: string;
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  tasks,
  sessions,
  dateRange,
  reportType
}) => {
  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    let yPos = 20;

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('PRODUCTIVITY REPORT', pageWidth / 2, yPos, { align: 'center' });
    yPos += 20;

    // Report details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Report Type: ${reportType.toUpperCase()}`, 20, yPos);
    yPos += 10;
    doc.text(`Date Range: ${format(dateRange.start, 'MMM d, yyyy')} - ${format(dateRange.end, 'MMM d, yyyy')}`, 20, yPos);
    yPos += 20;

    // Summary
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('SUMMARY', 20, yPos);
    yPos += 15;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const totalTime = sessions.reduce((acc, s) => acc + s.duration, 0);
    const totalHours = Math.round(totalTime / 3600 * 10) / 10;

    doc.text(`Total Tasks: ${totalTasks}`, 20, yPos);
    yPos += 8;
    doc.text(`Completed Tasks: ${completedTasks} (${Math.round(completedTasks / totalTasks * 100)}%)`, 20, yPos);
    yPos += 8;
    doc.text(`Total Time Tracked: ${totalHours} hours`, 20, yPos);
    yPos += 8;
    doc.text(`Average Time per Task: ${Math.round(totalTime / totalTasks / 60)} minutes`, 20, yPos);
    yPos += 20;

    // Task Details
    if (reportType === 'detailed' && tasks.length > 0) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('TASK DETAILS', 20, yPos);
      yPos += 15;

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');

      tasks.forEach((task, index) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }

        const taskTime = sessions
          .filter(s => s.taskId === task.id)
          .reduce((acc, s) => acc + s.duration, 0);
        const taskHours = Math.round(taskTime / 3600 * 10) / 10;

        doc.text(`${index + 1}. ${task.title}`, 20, yPos);
        yPos += 6;
        doc.text(`   Status: ${task.status.toUpperCase()} | Priority: ${task.priority.toUpperCase()}`, 25, yPos);
        yPos += 6;
        doc.text(`   Time Tracked: ${taskHours}h`, 25, yPos);
        yPos += 10;
      });
    }

    doc.save(`productivity-report-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
  };

  const generateCSV = () => {
    const headers = ['Task Title', 'Project', 'Status', 'Priority', 'Created Date', 'Time Tracked (hours)'];
    const csvData = [headers];

    tasks.forEach(task => {
      const taskTime = sessions
        .filter(s => s.taskId === task.id)
        .reduce((acc, s) => acc + s.duration, 0);
      const taskHours = Math.round(taskTime / 3600 * 10) / 10;

      csvData.push([
        task.title,
        task.status,
        task.priority,
        format(new Date(task.createdAt), 'yyyy-MM-dd'),
        taskHours.toString()
      ]);
    });

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `productivity-report-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={generatePDF}
        className="command-button px-4 py-3 flex items-center text-sm"
      >
        <FileText className="w-4 h-4 mr-2" />
        PDF
      </button>
      <button
        onClick={generateCSV}
        className="command-button px-4 py-3 flex items-center text-sm"
      >
        <Download className="w-4 h-4 mr-2" />
        CSV
      </button>
    </div>
  );
};

export default ReportGenerator;