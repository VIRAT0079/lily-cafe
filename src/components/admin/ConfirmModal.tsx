import React from 'react';
import { X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-primary/10">
          <h2 className="text-xl font-serif font-bold text-red-600">{title}</h2>
          <button onClick={onCancel} className="text-foreground/50 hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-foreground/80 mb-6">{message}</p>
          <div className="flex justify-end gap-3">
            <button 
              onClick={onCancel} 
              className="px-4 py-2 text-foreground/70 hover:bg-surface rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => {
                onConfirm();
                onCancel();
              }} 
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
