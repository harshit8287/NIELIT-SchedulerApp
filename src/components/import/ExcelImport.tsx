import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Info, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

interface SheetInfo {
  name: string;
  purpose: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  recordCount?: number;
  error?: string;
}

export function ExcelImport() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [sheets, setSheets] = useState<SheetInfo[]>([
    { name: 'Jan 26', purpose: 'Academic Schedule Data', status: 'pending' },
    { name: 'Lab 26', purpose: 'Lab & Room Availability', status: 'pending' },
    { name: 'Faculty 26', purpose: 'Faculty Availability', status: 'pending' },
  ]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.name.endsWith('.xlsx') || droppedFile?.name.endsWith('.xls')) {
      setFile(droppedFile);
    } else {
      toast.error('Please upload a valid Excel file (.xlsx or .xls)');
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const processFile = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setProgress(0);

    // Simulate processing each sheet
    for (let i = 0; i < sheets.length; i++) {
      setSheets(prev => prev.map((sheet, idx) => 
        idx === i ? { ...sheet, status: 'processing' } : sheet
      ));
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setProgress(((i + 1) / sheets.length) * 100);
      
      // Simulate success with mock data
      setSheets(prev => prev.map((sheet, idx) => 
        idx === i ? { 
          ...sheet, 
          status: 'success', 
          recordCount: Math.floor(Math.random() * 50) + 20 
        } : sheet
      ));
    }

    setIsProcessing(false);
    toast.success('Excel file imported successfully!', {
      description: 'All three sheets have been processed.',
    });
  };

  const resetImport = () => {
    setFile(null);
    setProgress(0);
    setSheets(sheets.map(s => ({ ...s, status: 'pending', recordCount: undefined, error: undefined })));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Import Excel</h2>
        <p className="text-muted-foreground">
          Upload the JAN 2026.xlsx file to import scheduling data
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload Zone */}
        <Card>
          <CardHeader>
            <CardTitle>Upload File</CardTitle>
            <CardDescription>
              Drag and drop your Excel file or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!file ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                  "upload-zone",
                  isDragging && "upload-zone-active"
                )}
              >
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="excel-upload"
                />
                <label htmlFor="excel-upload" className="cursor-pointer">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 font-medium">Drop your Excel file here</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    or click to browse
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Supports: .xlsx, .xls
                  </p>
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-4">
                  <FileSpreadsheet className="h-10 w-10 text-success" />
                  <div className="flex-1">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={resetImport}>
                    Change
                  </Button>
                </div>

                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Processing...</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                )}

                <Button
                  className="w-full"
                  onClick={processFile}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Import Data
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sheet Status */}
        <Card>
          <CardHeader>
            <CardTitle>Expected Sheets</CardTitle>
            <CardDescription>
              The Excel file must contain these three sheets
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sheets.map((sheet) => (
              <div
                key={sheet.name}
                className={cn(
                  "flex items-center gap-4 rounded-lg border p-4 transition-colors",
                  sheet.status === 'success' && "border-success/30 bg-success/5",
                  sheet.status === 'error' && "border-destructive/30 bg-destructive/5",
                  sheet.status === 'processing' && "border-primary/30 bg-primary/5"
                )}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  {sheet.status === 'pending' && (
                    <FileSpreadsheet className="h-5 w-5 text-muted-foreground" />
                  )}
                  {sheet.status === 'processing' && (
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  )}
                  {sheet.status === 'success' && (
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  )}
                  {sheet.status === 'error' && (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{sheet.name}</p>
                  <p className="text-sm text-muted-foreground">{sheet.purpose}</p>
                  {sheet.recordCount && (
                    <p className="text-xs text-success">{sheet.recordCount} records imported</p>
                  )}
                  {sheet.error && (
                    <p className="text-xs text-destructive">{sheet.error}</p>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-info" />
            File Requirements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h4 className="font-semibold text-primary">Sheet: Jan 26</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Contains batch schedules with columns: Batch Code, Total Students, Module, Subject, Faculty, Timing, Classroom/Lab, Start Date, End Date
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slot-lab">Sheet: Lab 26</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Lab/Classroom availability matrix. Rows are rooms with capacity, columns are time slots. Cells indicate occupied/reserved/free status.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slot-classroom">Sheet: Faculty 26</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Faculty availability matrix. Rows are faculty names, columns are time slots. Filled cells indicate unavailable slots.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
