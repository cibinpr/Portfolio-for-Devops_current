import React, { useRef, useState } from 'react';
import { Camera, Upload, Trash2, User, Check, AlertCircle } from 'lucide-react';

export default function ProfileAvatar({
  photo,
  onUpload,
  onRemove,
  size = "lg", // "sm", "md", "lg"
  editable = true
}) {
  const fileInputRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate image format
    if (!file.type.startsWith('image/')) {
      showNotice('error', 'Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    // Size check (max 4MB)
    if (file.size > 4 * 1024 * 1024) {
      showNotice('error', 'Image size should be less than 4MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      onUpload(dataUrl);
      showNotice('success', 'Profile photo updated!');
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // Reset input
  };

  const showNotice = (type, msg) => {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  };

  const triggerUpload = () => {
    if (editable && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Dimensions based on size prop
  const dimensions = {
    sm: { width: '36px', height: '36px', fontSize: '0.8rem' },
    md: { width: '64px', height: '64px', fontSize: '1.25rem' },
    lg: { width: '160px', height: '160px', fontSize: '2.5rem' }
  }[size] || { width: '160px', height: '160px', fontSize: '2.5rem' };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Hidden file input */}
      {editable && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp, image/gif"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          aria-label="Upload profile photo"
        />
      )}

      {/* Main Avatar Container */}
      <div
        onClick={editable ? triggerUpload : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: dimensions.width,
          height: dimensions.height,
          borderRadius: '50%',
          overflow: 'hidden',
          cursor: editable ? 'pointer' : 'default',
          position: 'relative',
          border: '3px solid var(--accent-emerald)',
          boxShadow: '0 0 20px rgba(16, 185, 129, 0.35)',
          backgroundColor: 'var(--bg-secondary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          transform: isHovered && editable ? 'scale(1.03)' : 'scale(1)'
        }}
        title={editable ? "Click to upload / change profile photo" : undefined}
      >
        {photo ? (
          <img
            src={photo}
            alt="Cibin Paulraj Roselet"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-emerald)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            fontSize: dimensions.fontSize
          }}>
            <span>CP</span>
          </div>
        )}

        {/* Hover Overlay when editable */}
        {editable && isHovered && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(2px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            gap: '0.35rem',
            animation: 'fadeIn 0.15s ease'
          }}>
            <Camera size={size === 'lg' ? 26 : 16} />
            {size === 'lg' && (
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {photo ? 'Change' : 'Upload'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Action Controls for LG size (Hero section) */}
      {editable && size === 'lg' && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          marginTop: '0.75rem'
        }}>
          <button
            type="button"
            onClick={triggerUpload}
            className="btn btn-secondary"
            style={{
              fontSize: '0.75rem',
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Upload size={13} style={{ color: 'var(--accent-emerald)' }} />
            <span>{photo ? 'Change Photo' : 'Upload Photo'}</span>
          </button>

          {photo && (
            <button
              type="button"
              onClick={onRemove}
              className="btn btn-secondary"
              style={{
                fontSize: '0.75rem',
                padding: '0.3rem 0.6rem',
                borderRadius: '9999px',
                color: '#ef4444'
              }}
              title="Remove custom photo"
              aria-label="Remove profile photo"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginTop: '0.5rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '0.4rem',
          fontSize: '0.75rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          zIndex: 30,
          backgroundColor: notification.type === 'success' ? '#065f46' : '#991b1b',
          color: '#ffffff',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem'
        }}>
          {notification.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
          <span>{notification.msg}</span>
        </div>
      )}
    </div>
  );
}
