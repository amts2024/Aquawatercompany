'use client';

import { useRef } from 'react';

export default function DnbSealBadge() {
    const formRef = useRef<HTMLFormElement>(null);

    const handleClick = () => {
        // Open popup window
        const popup = window.open(
            '',
            'formresult',
            'toolbar=0,scrollbars=1,location=0,statusbar=0,menubar=0,resizable=1,width=1020,height=700,left=100,top=100'
        );

        if (!popup) {
            alert('Popup blocked! Please allow popups for this site.');
            return;
        }

        formRef.current?.submit();
    };

    const images = [
        'https://profiles.dunsregistered.com/Images/seals/india/xdgfkjghdf.png',
        'https://profiles.dunsregistered.com/Images/seals/india/mxfdjhkgd.png',
        'https://profiles.dunsregistered.com/Images/seals/india/dsxyhlkyl.png',
        'https://profiles.dunsregistered.com/Images/seals/india/ewlxgfkgjfE.gif',
        'https://profiles.dunsregistered.com/Images/seals/india/dsafxhgljhkl.png',
    ];

    return (
        <div className="relative w-[114px] h-[97px]">
            <a
                onClick={handleClick}
                title="Click to verify D-U-N-S"
                style={{ cursor: 'pointer', display: 'block', width: '114px', height: '97px' }}
            >
                {images.map((src, idx) => (
                    <img
                        key={idx}
                        src={src.trim()}
                        alt={`DNB Seal ${idx}`}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            zIndex: idx,
                            backgroundColor: 'transparent',
                            width: '114px',
                            height: '97px',
                        }}
                    />
                ))}
            </a>

            <form
                ref={formRef}
                method="post"
                action="https://profiles.dunsregistered.com/TPIN-BAS-004.aspx"
                target="formresult"
                style={{ display: 'none' }}
            >
                <input name="iSealKey" type="text" value="A942033170882" readOnly />
            </form>
        </div>
    );
}
