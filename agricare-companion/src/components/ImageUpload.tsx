import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Camera, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onRemove: () => void;
}

const ImageUpload = ({ onImageSelect, selectedImage, onRemove }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        onImageSelect(file);
        setPreview(URL.createObjectURL(file));
        // Simulate upload progress
        setUploadProgress(0);
        const interval = setInterval(() => {
          setUploadProgress((p) => {
            if (p >= 100) { clearInterval(interval); return 100; }
            return p + 20;
          });
        }, 200);
      }
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".webp"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  const handleRemove = () => {
    setPreview(null);
    setUploadProgress(0);
    onRemove();
  };

  if (preview && selectedImage) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border shadow-card animate-fade-in">
        <img src={preview} alt="Crop preview" className="w-full h-64 object-cover" />
        <div className="absolute top-3 right-3">
          <Button size="icon" variant="destructive" onClick={handleRemove} className="h-8 w-8 rounded-full">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-4 bg-card">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-foreground font-medium truncate">{selectedImage.name}</span>
            <span className="text-muted-foreground">{(selectedImage.size / 1024 / 1024).toFixed(1)} MB</span>
          </div>
          {uploadProgress < 100 && <Progress value={uploadProgress} className="h-1.5" />}
          {uploadProgress >= 100 && (
            <p className="text-xs text-success font-medium flex items-center gap-1">
              <ImageIcon className="h-3 w-3" /> Ready for diagnosis
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
        isDragActive ? "border-primary bg-primary/5 scale-[1.02]" : "border-border hover:border-primary/50 hover:bg-muted/50"
      }`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Upload className="h-8 w-8 text-primary" />
        </div>
        <div>
          <p className="text-foreground font-medium text-lg">
            {isDragActive ? "Drop your image here" : "Upload crop image"}
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            Drag & drop or click to browse • JPG, PNG, WebP (max 10MB)
          </p>
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="outline" className="gap-2">
            <ImageIcon className="h-4 w-4" /> Browse Files
          </Button>
          <Button type="button" variant="outline" className="gap-2 sm:hidden">
            <Camera className="h-4 w-4" /> Take Photo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
