import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Plus,
  Trash2,
  Printer,
  RotateCcw,
  Upload,
  Eye,
  Edit3,
  ArrowUp,
  ArrowDown,
  FileText,
  Building2,
  Landmark,
  User,
  Receipt,
  Sparkles,
  Check,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';

const STORAGE_KEY = 'standalone_invoice_generator_v2';

const DEFAULT_INVOICE = {
  accentColor: '#65a30d',
  showBorder: true,
  borderStyle: 'corner-brackets', // 'corner-brackets' | 'double-classic' | 'left-ribbon' | 'tech-frame'
  showLogo: true,
  customLogoUrl: '',
  brandName: 'Acme Studio\nEnterprise\nSolutions',
  headerEmail: 'billing@acmestudio.test',
  headerPhone: '+91 9876543210',
  headerWebsite: 'https://acmestudio.test',
  documentTitle: 'INVOICE',
  orderNumberLabel: 'ORDER NUMBER:',
  orderNumber: '#INV-2026-001',
  paymentStatus: 'NONE', // 'NONE' | 'PAID' | 'PARTIAL' | 'DUE'

  invoiceToLabel: 'INVOICE TO:',
  clientName: 'ALEX MERCER',
  clientPhone: '+91 9123456789',
  clientEmail: 'alex@clientdemo.test',
  clientAddress: '101 Innovation Park,\nTech Corridor, Sector 5,\nBengaluru, 560001',
  invoiceDateLabel: 'INVOICE DATE:',
  invoiceDate: '02/12/2026',
  dueDateLabel: 'DUE DATE:',
  dueDate: '',

  currencySymbol: '₹',
  formatWithCommas: true,
  itemColumnLabel: 'ITEM',
  amountColumnLabel: 'AMOUNT',
  items: [
    {
      id: 'item-1',
      description: 'Total Project Retainer Value',
      amount: '20000',
      includeInSubtotal: false,
    },
    {
      id: 'item-2',
      description: 'First Milestone / Part\nPayment (50%)',
      amount: '10000',
      includeInSubtotal: true,
    },
  ],

  subtotalLabel: 'SUBTOTAL',
  autoCalculateSubtotal: true,
  manualSubtotal: '10000',

  showTax: true,
  taxLabel: 'Tax',
  taxPercent: '18',

  totalLabel: 'Total',
  autoCalculateTotal: true,
  manualTotal: '11800',

  thankYouText: 'Thank you!',
  notesText: '',
  nextPageNoticeText: 'Bank & Company details are continued on the next page.',

  bankDetailsTitle: 'Bank Details:',
  bankDetailsLines: [
    'Name: ACME STUDIO SOLUTIONS PVT LTD',
    'Account number: 00001234567890',
    'IFSC : TEST0001234',
    'Branch : Tech Park Branch',
  ],

  companyDetailsTitle: 'Company Details :',
  companyDetailsLines: [
    'Name : ACME STUDIO SOLUTIONS PVT LTD',
    'GST : 29ABCDE1234F1Z5',
    'PAN: ABCDE1234F',
    '',
    'Suite 400, Sample Business Plaza,',
    'MG Road, Bengaluru,',
    'Karnataka - 560001',
  ],
};

const DefaultBrandLogo = () => (
  <svg
    width="68"
    height="68"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0 }}
  >
    {/* Outer Black Hexagon */}
    <polygon
      points="50,4 92,27 92,73 50,96 8,73 8,27"
      fill="#ffffff"
      stroke="#111111"
      strokeWidth="3.5"
    />
    {/* Inner Green Hexagon */}
    <polygon
      points="50,11 86,31 86,69 50,89 14,69 14,31"
      fill="#84cc16"
      stroke="#111111"
      strokeWidth="2.5"
    />
    {/* Brand Text */}
    <text
      x="50"
      y="52"
      textAnchor="middle"
      fill="#111111"
      fontSize="18"
      fontWeight="800"
      fontFamily="Inter, Arial, sans-serif"
      letterSpacing="1"
    >
      ACME
    </text>
    {/* Small Subtitle Text */}
    <text
      x="50"
      y="64"
      textAnchor="middle"
      fill="#111111"
      fontSize="6.5"
      fontWeight="700"
      fontFamily="Inter, Arial, sans-serif"
      letterSpacing="0.8"
    >
      STUDIO
    </text>
  </svg>
);

const PageBorderOverlay = ({ styleType, accentColor = '#65a30d', pageIndex = 0, label = 'INVOICE' }) => {
  const topOffset = pageIndex * 1123;

  return (
    <div
      style={{
        position: 'absolute',
        top: `${topOffset}px`,
        left: 0,
        width: '794px',
        height: '1123px',
        pointerEvents: 'none',
        zIndex: 5,
        boxSizing: 'border-box',
      }}
    >
      {/* 1. Executive Corner Brackets */}
      {styleType === 'corner-brackets' && (
        <div
          style={{
            position: 'absolute',
            inset: '18px',
            border: '1px solid #cbd5e1',
            borderRadius: '4px',
          }}
        >
          {/* Top-Left Bracket */}
          <div style={{ position: 'absolute', top: '-2px', left: '-2px', width: '28px', height: '28px', borderTop: `4px solid ${accentColor}`, borderLeft: `4px solid ${accentColor}`, borderTopLeftRadius: '4px' }} />
          {/* Top-Right Bracket */}
          <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '28px', height: '28px', borderTop: `4px solid ${accentColor}`, borderRight: `4px solid ${accentColor}`, borderTopRightRadius: '4px' }} />
          {/* Bottom-Left Bracket */}
          <div style={{ position: 'absolute', bottom: '-2px', left: '-2px', width: '28px', height: '28px', borderBottom: `4px solid ${accentColor}`, borderLeft: `4px solid ${accentColor}`, borderBottomLeftRadius: '4px' }} />
          {/* Bottom-Right Bracket */}
          <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '28px', height: '28px', borderBottom: `4px solid ${accentColor}`, borderRight: `4px solid ${accentColor}`, borderBottomRightRadius: '4px' }} />
          {/* Subtle Top Center Micro-Tag */}
          <div
            style={{
              position: 'absolute',
              top: '-8px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#ffffff',
              padding: '0 10px',
              fontSize: '8.5px',
              fontWeight: 800,
              letterSpacing: '0.2em',
              color: '#94a3b8',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </div>
        </div>
      )}

      {/* 2. Classic Double Frame */}
      {styleType === 'double-classic' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: '2px solid #0f172a',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '22px',
              border: `1.5px solid ${accentColor}`,
            }}
          />
          {/* Corner Diamonds */}
          {[
            { top: '13px', left: '13px' },
            { top: '13px', right: '13px' },
            { bottom: '13px', left: '13px' },
            { bottom: '13px', right: '13px' },
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                ...pos,
                width: '10px',
                height: '10px',
                background: accentColor,
                border: '2px solid #0f172a',
                transform: 'rotate(45deg)',
              }}
            />
          ))}
        </>
      )}

      {/* 3. Creative Left Ribbon & Frame */}
      {styleType === 'left-ribbon' && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '16px',
              bottom: '16px',
              left: '16px',
              width: '10px',
              background: `linear-gradient(180deg, ${accentColor} 0%, #0f172a 100%)`,
              borderRadius: '4px 0 0 4px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '16px',
              bottom: '16px',
              left: '26px',
              right: '16px',
              borderTop: '1px solid #cbd5e1',
              borderRight: '1px solid #cbd5e1',
              borderBottom: '1px solid #cbd5e1',
              borderRadius: '0 6px 6px 0',
            }}
          />
        </>
      )}

      {/* 4. Modern Tech Frame */}
      {styleType === 'tech-frame' && (
        <div
          style={{
            position: 'absolute',
            inset: '18px',
            border: '1.5px dashed #cbd5e1',
            borderRadius: '10px',
          }}
        >
          {/* Top-Left & Bottom-Right Solid Accent Bars */}
          <div style={{ position: 'absolute', top: '-2px', left: '24px', width: '90px', height: '4px', background: accentColor, borderRadius: '99px' }} />
          <div style={{ position: 'absolute', bottom: '-2px', right: '24px', width: '90px', height: '4px', background: '#0f172a', borderRadius: '99px' }} />
          {/* Corner Dots */}
          <div style={{ position: 'absolute', top: '-4px', left: '-4px', width: '8px', height: '8px', borderRadius: '50%', background: accentColor }} />
          <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '8px', height: '8px', borderRadius: '50%', background: '#0f172a' }} />
          <div style={{ position: 'absolute', bottom: '-4px', left: '-4px', width: '8px', height: '8px', borderRadius: '50%', background: '#0f172a' }} />
          <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', width: '8px', height: '8px', borderRadius: '50%', background: accentColor }} />
        </div>
      )}
    </div>
  );
};

export const InvoiceGeneratorPage = () => {
  const [invoice, setInvoice] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_INVOICE, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_INVOICE;
  });

  const [mobileView, setMobileView] = useState('split'); // 'split' | 'edit' | 'preview'
  const [activeSection, setActiveSection] = useState('all'); // 'all' | 'header' | 'client' | 'services' | 'totals' | 'footer'
  const [savedToast, setSavedToast] = useState(false);
  const [previewZoom, setPreviewZoom] = useState('fit'); // 'fit' | 0.7 | 0.85 | 1
  const [fitScale, setFitScale] = useState(0.82);
  const [sheetHeight, setSheetHeight] = useState(1123);
  const [footerPushPx, setFooterPushPx] = useState(0);

  const previewContainerRef = useRef(null);
  const sheetRef = useRef(null);
  const contentRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const updateScale = () => {
      if (!previewContainerRef.current) return;
      const availableWidth = previewContainerRef.current.clientWidth - 48;
      if (availableWidth > 0) {
        const nextScale = Math.min(1, Math.max(0.45, availableWidth / 794));
        setFitScale(Number(nextScale.toFixed(3)));
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (previewContainerRef.current) ro.observe(previewContainerRef.current);
    window.addEventListener('resize', updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [mobileView]);

  useEffect(() => {
    if (!sheetRef.current) return;
    const measure = () => {
      if (!sheetRef.current) return;

      let nextPush = 0;
      if (contentRef.current && footerRef.current) {
        const A4_H = 1123;
        const PAGE_PAD = 54;
        const BASE_GAP = 42;
        const contentBottom = contentRef.current.offsetTop + contentRef.current.offsetHeight;
        const footerH = footerRef.current.offsetHeight;
        const naturalFooterStart = contentBottom + BASE_GAP;
        const pageIdx = Math.floor(naturalFooterStart / A4_H);
        const pageSafeBottom = (pageIdx + 1) * A4_H - PAGE_PAD;

        if (naturalFooterStart + footerH > pageSafeBottom) {
          const nextPageTop = (pageIdx + 1) * A4_H + PAGE_PAD;
          nextPush = Math.max(0, Math.ceil(nextPageTop - naturalFooterStart));
        }
      }

      setFooterPushPx((prev) => (prev !== nextPush ? nextPush : prev));

      // Compute full A4 page-aligned height
      const rawH = sheetRef.current.scrollHeight || 1123;
      const pages = Math.max(1, Math.ceil(rawH / 1123));
      const alignedH = pages * 1123;
      setSheetHeight((prev) => (prev !== alignedH ? alignedH : prev));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sheetRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    if (footerRef.current) ro.observe(footerRef.current);
    return () => ro.disconnect();
  }, [invoice, mobileView, footerPushPx]);

  const effectiveScale = previewZoom === 'fit' ? fitScale : previewZoom;
  const pageCount = Math.max(1, Math.ceil(sheetHeight / 1123));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
    } catch {
      // ignore storage errors
    }
  }, [invoice]);

  const updateField = (field, value) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  // Calculations
  const computedSubtotal = useMemo(() => {
    if (!invoice.autoCalculateSubtotal) {
      return Number(invoice.manualSubtotal) || 0;
    }
    return invoice.items.reduce((sum, item) => {
      if (!item.includeInSubtotal) return sum;
      const val = parseFloat(String(item.amount).replace(/,/g, ''));
      return sum + (isNaN(val) ? 0 : val);
    }, 0);
  }, [invoice.items, invoice.autoCalculateSubtotal, invoice.manualSubtotal]);

  const taxAmount = useMemo(() => {
    if (!invoice.showTax) return 0;
    const pct = parseFloat(invoice.taxPercent) || 0;
    return (computedSubtotal * pct) / 100;
  }, [computedSubtotal, invoice.showTax, invoice.taxPercent]);

  const computedTotal = useMemo(() => {
    if (!invoice.autoCalculateTotal) {
      return Number(invoice.manualTotal) || 0;
    }
    return Math.round((computedSubtotal + taxAmount) * 100) / 100;
  }, [computedSubtotal, taxAmount, invoice.autoCalculateTotal, invoice.manualTotal]);

  const formatAmount = (val) => {
    const num = parseFloat(String(val).replace(/,/g, ''));
    if (isNaN(num)) return val;
    if (invoice.formatWithCommas) {
      return Number.isInteger(num)
        ? num.toLocaleString('en-IN')
        : num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return Number.isInteger(num) ? String(num) : num.toFixed(2);
  };

  const sanitizeTel = (phone) => {
    if (!phone) return '';
    return String(phone).replace(/[^+\d]/g, '');
  };

  // Item handlers
  const addServiceItem = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      description: 'New Service / Consultation',
      amount: '5000',
      includeInSubtotal: true,
    };
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const updateItem = (id, key, value) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
    }));
  };

  const removeItem = (id) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const moveItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= invoice.items.length) return;
    const updated = [...invoice.items];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    updateField('items', updated);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateField('customLogoUrl', ev.target?.result || '');
      updateField('showLogo', true);
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setInvoice(DEFAULT_INVOICE);
    localStorage.removeItem(STORAGE_KEY);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleNextInvoice = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();

    // Auto-increment trailing digits in orderNumber if present
    const nextOrder = String(invoice.orderNumber || '#INV-2026-001').replace(/(\d+)$/, (m) =>
      String(Number(m) + 1).padStart(m.length, '0')
    );

    setInvoice((prev) => ({
      ...prev,
      orderNumber: nextOrder,
      invoiceDate: `${dd}/${mm}/${yyyy}`,
    }));
  };

  const handlePrint = () => {
    const prevTitle = document.title;
    const safeOrder = (invoice.orderNumber || 'Invoice').replace(/[^\w#-]/g, '');
    const safeClient = (invoice.clientName || 'Client').replace(/[^\w-]/g, '_');
    document.title = `Invoice_${safeOrder}_${safeClient}`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  // Vault Design System aligned editor styles
  const labelStyle = {
    display: 'block',
    fontSize: '0.72rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    color: 'var(--text-muted)',
    marginBottom: '0.35rem',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem 0.7rem',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-input)',
    color: 'var(--text-main)',
    fontSize: '0.84rem',
    fontFamily: 'inherit',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const sectionCardStyle = {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-lg)',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    boxShadow: 'var(--shadow-xs)',
  };

  return (
    <div
      className="invoice-page-root"
      style={{
        minHeight: '100vh',
        background: 'var(--bg-app)',
        color: 'var(--text-main)',
        fontFamily: 'var(--font-sans)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Print-specific CSS */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body, html {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .invoice-page-root {
            background: #ffffff !important;
            min-height: auto !important;
            display: block !important;
          }
          .invoice-workspace {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .invoice-preview-pane {
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
            display: block !important;
          }
          .invoice-a4-scale-wrap {
            width: 100% !important;
            height: auto !important;
            transform: none !important;
            margin: 0 !important;
          }
          .invoice-a4-sheet {
            box-shadow: none !important;
            border: none !important;
            margin: 0 auto !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: auto !important;
            padding: 16mm 18mm !important;
            transform: none !important;
          }
          .invoice-item-row,
          .invoice-totals-block,
          .invoice-footer-block {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .invoice-footer-block {
            margin-top: 28px !important;
          }
        }
      `}</style>

      {/* Top Standalone Toolbar (Vault Monochrome Design System) */}
      <header
        className="no-print"
        style={{
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-color)',
          padding: '0.75rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <FileText size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Invoice Generator</span>
              <span
                style={{
                  fontSize: '0.66rem',
                  padding: '0.12rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-color)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Standalone
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Fully modifiable invoice builder • Add services & export to PDF
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          {/* View Mode Switcher */}
          <div
            style={{
              display: 'flex',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-sm)',
              padding: '2px',
              border: '1px solid var(--border-color)',
            }}
          >
            {[
              { id: 'split', label: 'Split View' },
              { id: 'edit', label: 'Editor', icon: Edit3 },
              { id: 'preview', label: 'Preview', icon: Eye },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setMobileView(mode.id)}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 'var(--radius-xs)',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  background: mobileView === mode.id ? 'var(--primary)' : 'transparent',
                  color: mobileView === mode.id ? 'var(--primary-foreground)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                {mode.icon && <mode.icon size={13} />}
                <span>{mode.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleNextInvoice}
            title="Increment Order # & set today's date"
            style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Plus size={14} />
            <span>Next Invoice #</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleReset}
            style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
          >
            {savedToast ? <Check size={14} style={{ color: 'var(--success)' }} /> : <RotateCcw size={14} />}
            <span>{savedToast ? 'Reset Done' : 'Reset Default'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handlePrint}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}
          >
            <Printer size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div
        className="invoice-workspace"
        style={{
          display: 'grid',
          gridTemplateColumns:
            mobileView === 'split'
              ? 'minmax(360px, 460px) 1fr'
              : '1fr',
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* LEFT PANEL: MODIFIABLE EDITOR */}
        {mobileView !== 'preview' && (
          <aside
            className="no-print"
            style={{
              background: 'var(--bg-app)',
              borderRight: '1px solid var(--border-color)',
              padding: '1.25rem',
              overflowY: 'auto',
              maxHeight: mobileView === 'split' ? 'calc(100vh - 61px)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {/* Quick Section Filter Pills */}
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'All Fields' },
                { id: 'header', label: 'Brand & Header' },
                { id: 'client', label: 'Client' },
                { id: 'services', label: 'Services' },
                { id: 'totals', label: 'Totals & Tax' },
                { id: 'footer', label: 'Bank & Company' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`btn btn-sm ${activeSection === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                    fontSize: '0.73rem',
                    fontWeight: 600,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 1. BRANDING & HEADER */}
            {(activeSection === 'all' || activeSection === 'header') && (
              <div style={sectionCardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                    <Sparkles size={15} />
                    <span>Header & Branding</span>
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={invoice.showLogo}
                      onChange={(e) => updateField('showLogo', e.target.checked)}
                    />
                    Show Logo
                  </label>
                </div>

                {/* Theme Accent Color */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Accent Color
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {['#65a30d', '#0f172a', '#2563eb', '#059669', '#7c3aed', '#d97706'].map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => updateField('accentColor', col)}
                        title={col}
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: col,
                          border: invoice.accentColor === col ? '2px solid var(--text-main)' : '1px solid var(--border-color)',
                          cursor: 'pointer',
                          boxShadow: invoice.accentColor === col ? '0 0 0 2px var(--primary)' : 'none',
                        }}
                      />
                    ))}
                    <input
                      type="color"
                      value={invoice.accentColor || '#65a30d'}
                      onChange={(e) => updateField('accentColor', e.target.value)}
                      style={{ width: '24px', height: '22px', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
                    />
                  </div>
                </div>

                {/* Creative Page Border Controls */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', flexWrap: 'wrap', padding: '0.55rem 0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-main)', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={invoice.showBorder !== false}
                      onChange={(e) => updateField('showBorder', e.target.checked)}
                    />
                    <span>Creative A4 Border</span>
                  </label>
                  {invoice.showBorder !== false && (
                    <select
                      style={{ ...inputStyle, width: 'auto', padding: '0.3rem 0.55rem', fontSize: '0.75rem' }}
                      value={invoice.borderStyle || 'corner-brackets'}
                      onChange={(e) => updateField('borderStyle', e.target.value)}
                    >
                      <option value="corner-brackets">Corner Brackets</option>
                      <option value="double-classic">Classic Double Frame</option>
                      <option value="left-ribbon">Left Accent Ribbon</option>
                      <option value="tech-frame">Modern Tech Frame</option>
                    </select>
                  )}
                </div>

                {/* Logo Upload */}
                {invoice.showLogo && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <label
                      style={{
                        padding: '0.4rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px dashed var(--border-color)',
                        background: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <Upload size={13} />
                      <span>Upload Custom Logo</span>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: 'none' }} />
                    </label>
                    {invoice.customLogoUrl && (
                      <button
                        type="button"
                        onClick={() => updateField('customLogoUrl', '')}
                        style={{
                          padding: '0.38rem 0.65rem',
                          borderRadius: '6px',
                          border: '1px solid #334155',
                          background: '#0f172a',
                          color: '#f87171',
                          fontSize: '0.74rem',
                          cursor: 'pointer',
                        }}
                      >
                        Use Default Logo
                      </button>
                    )}
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Brand Name (Multiline)</label>
                    <textarea
                      rows={3}
                      style={inputStyle}
                      value={invoice.brandName}
                      onChange={(e) => updateField('brandName', e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div>
                      <label style={labelStyle}>Header Email</label>
                      <input
                        type="text"
                        style={inputStyle}
                        value={invoice.headerEmail}
                        onChange={(e) => updateField('headerEmail', e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Header Phone</label>
                      <input
                        type="text"
                        style={inputStyle}
                        value={invoice.headerPhone}
                        onChange={(e) => updateField('headerPhone', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem' }}>
                  <div>
                    <label style={labelStyle}>Title</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.documentTitle}
                      onChange={(e) => updateField('documentTitle', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Order Label</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.orderNumberLabel}
                      onChange={(e) => updateField('orderNumberLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Order Number</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.orderNumber}
                      onChange={(e) => updateField('orderNumber', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '0.6rem' }}>
                  <div>
                    <label style={labelStyle}>Website (Optional Link)</label>
                    <input
                      type="text"
                      style={inputStyle}
                      placeholder="https://acmestudio.test"
                      value={invoice.headerWebsite || ''}
                      onChange={(e) => updateField('headerWebsite', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Status Badge</label>
                    <select
                      style={inputStyle}
                      value={invoice.paymentStatus || 'NONE'}
                      onChange={(e) => updateField('paymentStatus', e.target.value)}
                    >
                      <option value="NONE">None (Hidden)</option>
                      <option value="PAID">PAID</option>
                      <option value="PARTIAL">PARTIAL</option>
                      <option value="DUE">PAYMENT DUE</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 2. CLIENT & DATE */}
            {(activeSection === 'all' || activeSection === 'client') && (
              <div style={sectionCardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                  <User size={15} color="#38bdf8" />
                  <span>Client & Invoice Date</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Invoice To Label</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.invoiceToLabel}
                      onChange={(e) => updateField('invoiceToLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Client Name</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.clientName}
                      onChange={(e) => updateField('clientName', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Client Phone</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.clientPhone}
                      onChange={(e) => updateField('clientPhone', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Client Email (Optional)</label>
                    <input
                      type="email"
                      style={inputStyle}
                      placeholder="client@company.com"
                      value={invoice.clientEmail || ''}
                      onChange={(e) => updateField('clientEmail', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Invoice Date</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.invoiceDate}
                      onChange={(e) => updateField('invoiceDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Due Date (Optional)</label>
                    <input
                      type="text"
                      style={inputStyle}
                      placeholder="e.g. 15/12/2025"
                      value={invoice.dueDate || ''}
                      onChange={(e) => updateField('dueDate', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Client Address</label>
                    <textarea
                      rows={3}
                      style={inputStyle}
                      value={invoice.clientAddress}
                      onChange={(e) => updateField('clientAddress', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Date Label</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.invoiceDateLabel}
                      onChange={(e) => updateField('invoiceDateLabel', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. SERVICES / ITEMS */}
            {(activeSection === 'all' || activeSection === 'services') && (
              <div style={sectionCardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                    <Receipt size={15} />
                    <span>Services & Line Items ({invoice.items.length})</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={addServiceItem}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}
                  >
                    <Plus size={14} />
                    <span>Add Service</span>
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: '0.6rem' }}>
                  <div>
                    <label style={labelStyle}>Currency</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.currencySymbol}
                      onChange={(e) => updateField('currencySymbol', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Item Header</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.itemColumnLabel}
                      onChange={(e) => updateField('itemColumnLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Amount Header</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.amountColumnLabel}
                      onChange={(e) => updateField('amountColumnLabel', e.target.value)}
                    />
                  </div>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={invoice.formatWithCommas !== false}
                    onChange={(e) => updateField('formatWithCommas', e.target.checked)}
                  />
                  <span>Format amounts with commas (e.g. ₹11,800)</span>
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {invoice.items.map((item, idx) => (
                    <div
                      key={item.id}
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.7rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                          Service #{idx + 1}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <button
                            type="button"
                            onClick={() => moveItem(idx, -1)}
                            disabled={idx === 0}
                            title="Move Up"
                            style={{
                              padding: '0.2rem',
                              background: 'transparent',
                              border: 'none',
                              color: idx === 0 ? 'var(--border-color)' : 'var(--text-muted)',
                              cursor: idx === 0 ? 'default' : 'pointer',
                            }}
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveItem(idx, 1)}
                            disabled={idx === invoice.items.length - 1}
                            title="Move Down"
                            style={{
                              padding: '0.2rem',
                              background: 'transparent',
                              border: 'none',
                              color: idx === invoice.items.length - 1 ? 'var(--border-color)' : 'var(--text-muted)',
                              cursor: idx === invoice.items.length - 1 ? 'default' : 'pointer',
                            }}
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            title="Remove Service"
                            style={{
                              padding: '0.2rem',
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--danger)',
                              cursor: 'pointer',
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: '0.55rem' }}>
                        <textarea
                          rows={2}
                          style={{ ...inputStyle, background: 'var(--bg-card)' }}
                          placeholder="Service description..."
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                        />
                        <input
                          type="text"
                          style={{ ...inputStyle, background: 'var(--bg-card)', textAlign: 'right', fontWeight: 700 }}
                          placeholder="Amount"
                          value={item.amount}
                          onChange={(e) => updateItem(item.id, 'amount', e.target.value)}
                        />
                      </div>

                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.73rem',
                          color: item.includeInSubtotal ? 'var(--success)' : 'var(--text-muted)',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={item.includeInSubtotal}
                          onChange={(e) => updateItem(item.id, 'includeInSubtotal', e.target.checked)}
                        />
                        <span>Include in Subtotal calculation (uncheck for informational rows like Total Project Value)</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. TOTALS, TAX & THANK YOU */}
            {(activeSection === 'all' || activeSection === 'totals') && (
              <div style={sectionCardStyle}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Totals, Tax & Message</div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Subtotal Label</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.subtotalLabel}
                      onChange={(e) => updateField('subtotalLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label style={labelStyle}>Subtotal Value</label>
                      <label style={{ fontSize: '0.7rem', color: '#a3e635', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={invoice.autoCalculateSubtotal}
                          onChange={(e) => updateField('autoCalculateSubtotal', e.target.checked)}
                        />
                        Auto
                      </label>
                    </div>
                    <input
                      type="text"
                      style={inputStyle}
                      disabled={invoice.autoCalculateSubtotal}
                      value={invoice.autoCalculateSubtotal ? computedSubtotal : invoice.manualSubtotal}
                      onChange={(e) => updateField('manualSubtotal', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label style={labelStyle}>Tax Label</label>
                      <label style={{ fontSize: '0.7rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={invoice.showTax}
                          onChange={(e) => updateField('showTax', e.target.checked)}
                        />
                        Show
                      </label>
                    </div>
                    <input
                      type="text"
                      style={inputStyle}
                      disabled={!invoice.showTax}
                      value={invoice.taxLabel}
                      onChange={(e) => updateField('taxLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Tax Percentage (%)</label>
                    <input
                      type="number"
                      style={inputStyle}
                      disabled={!invoice.showTax}
                      value={invoice.taxPercent}
                      onChange={(e) => updateField('taxPercent', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={labelStyle}>Total Label</label>
                    <input
                      type="text"
                      style={inputStyle}
                      value={invoice.totalLabel}
                      onChange={(e) => updateField('totalLabel', e.target.value)}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label style={labelStyle}>Total Value</label>
                      <label style={{ fontSize: '0.7rem', color: '#a3e635', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={invoice.autoCalculateTotal}
                          onChange={(e) => updateField('autoCalculateTotal', e.target.checked)}
                        />
                        Auto
                      </label>
                    </div>
                    <input
                      type="text"
                      style={inputStyle}
                      disabled={invoice.autoCalculateTotal}
                      value={invoice.autoCalculateTotal ? computedTotal : invoice.manualTotal}
                      onChange={(e) => updateField('manualTotal', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Thank You Message</label>
                  <input
                    type="text"
                    style={inputStyle}
                    value={invoice.thankYouText}
                    onChange={(e) => updateField('thankYouText', e.target.value)}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Payment Notes / Terms (Optional)</label>
                  <textarea
                    rows={2}
                    style={inputStyle}
                    placeholder="e.g. Please mention Order #INV-2026-001 in bank transfer remarks."
                    value={invoice.notesText || ''}
                    onChange={(e) => updateField('notesText', e.target.value)}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Next-Page Details Notice (Auto-shown on overflow)</label>
                  <input
                    type="text"
                    style={inputStyle}
                    value={invoice.nextPageNoticeText ?? ''}
                    onChange={(e) => updateField('nextPageNoticeText', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* 5. BANK DETAILS & COMPANY DETAILS */}
            {(activeSection === 'all' || activeSection === 'footer') && (
              <div style={sectionCardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                  <Landmark size={15} color="#fbbf24" />
                  <span>Bank Details</span>
                </div>
                <div>
                  <label style={labelStyle}>Bank Section Title</label>
                  <input
                    type="text"
                    style={inputStyle}
                    value={invoice.bankDetailsTitle}
                    onChange={(e) => updateField('bankDetailsTitle', e.target.value)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Bank Lines (One per line)</label>
                  <textarea
                    rows={4}
                    style={inputStyle}
                    value={invoice.bankDetailsLines.join('\n')}
                    onChange={(e) => updateField('bankDetailsLines', e.target.value.split('\n'))}
                  />
                </div>

                <div style={{ borderTop: '1px solid #334155', paddingTop: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                  <Building2 size={15} color="#34d399" />
                  <span>Company Details</span>
                </div>
                <div>
                  <label style={labelStyle}>Company Section Title</label>
                  <input
                    type="text"
                    style={inputStyle}
                    value={invoice.companyDetailsTitle}
                    onChange={(e) => updateField('companyDetailsTitle', e.target.value)}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Company Lines (One per line, blank line creates spacing)</label>
                  <textarea
                    rows={7}
                    style={inputStyle}
                    value={invoice.companyDetailsLines.join('\n')}
                    onChange={(e) => updateField('companyDetailsLines', e.target.value.split('\n'))}
                  />
                </div>
              </div>
            )}
          </aside>
        )}

        {/* RIGHT PANEL: LIVE A4 INVOICE SHEET PREVIEW */}
        {mobileView !== 'edit' && (
          <main
            ref={previewContainerRef}
            className="invoice-preview-pane"
            style={{
              background: 'var(--bg-surface)',
              padding: '1.25rem 1.5rem 2.5rem',
              overflowY: 'auto',
              overflowX: 'auto',
              maxHeight: mobileView === 'split' ? 'calc(100vh - 61px)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            {/* A4 Preview Control Bar */}
            <div
              className="no-print"
              style={{
                width: '100%',
                maxWidth: `${Math.round(794 * effectiveScale)}px`,
                minWidth: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
                padding: '0.45rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '0.18rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-main)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  A4 • 210 × 297 mm
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {pageCount === 1 ? '1 Page' : `${pageCount} Pages (Split Shown)`}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {[
                  { id: 'fit', label: `Fit (${Math.round(fitScale * 100)}%)` },
                  { id: 0.75, label: '75%' },
                  { id: 0.85, label: '85%' },
                  { id: 1, label: '100%' },
                ].map((z) => (
                  <button
                    key={String(z.id)}
                    type="button"
                    onClick={() => setPreviewZoom(z.id)}
                    style={{
                      padding: '0.22rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      background: previewZoom === z.id ? 'var(--primary)' : 'transparent',
                      color: previewZoom === z.id ? 'var(--primary-foreground)' : 'var(--text-muted)',
                    }}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scaled A4 Container */}
            <div
              className="invoice-a4-scale-wrap"
              style={{
                width: `${794 * effectiveScale}px`,
                height: `${sheetHeight * effectiveScale}px`,
                position: 'relative',
                flexShrink: 0,
              }}
            >
              {/* A4 White Paper Sheet */}
              <div
                ref={sheetRef}
                className="invoice-a4-sheet"
                style={{
                  width: '794px', // Exact A4 width at 96dpi
                  minHeight: '1123px', // Exact A4 height at 96dpi
                  background: '#ffffff',
                  color: '#111111',
                  padding: '54px 62px',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.08)',
                  borderRadius: '2px',
                  boxSizing: 'border-box',
                  fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  transform: `scale(${effectiveScale})`,
                  transformOrigin: 'top left',
                }}
              >
                {/* Creative Page Border per A4 Page */}
                {invoice.showBorder !== false &&
                  Array.from({ length: pageCount }).map((_, pageIdx) => (
                    <PageBorderOverlay
                      key={`border-${pageIdx}`}
                      styleType={invoice.borderStyle || 'corner-brackets'}
                      accentColor={invoice.accentColor || '#65a30d'}
                      pageIndex={pageIdx}
                      label={invoice.documentTitle || 'INVOICE'}
                    />
                  ))}

                {/* Visual A4 Page Split Guides when content spans > 1 A4 page */}
                {Array.from({ length: pageCount - 1 }).map((_, pageIdx) => {
                  const splitY = (pageIdx + 1) * 1123;
                  return (
                    <div
                      key={pageIdx}
                      className="no-print"
                      style={{
                        position: 'absolute',
                        top: `${splitY}px`,
                        left: 0,
                        right: 0,
                        borderTop: '2px dashed #ef4444',
                        zIndex: 20,
                        pointerEvents: 'none',
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        style={{
                          transform: 'translateY(-50%)',
                          background: '#ef4444',
                          color: '#ffffff',
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '999px',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                        }}
                      >
                        A4 Page {pageIdx + 1} / Page {pageIdx + 2} Split
                      </span>
                    </div>
                  );
                })}
              <div ref={contentRef}>
                {/* TOP ACCENT STRIP */}
                <div
                  style={{
                    height: '6px',
                    width: '100%',
                    background: `linear-gradient(90deg, ${invoice.accentColor || '#65a30d'} 0%, #0f172a 100%)`,
                    borderRadius: '4px',
                    marginBottom: '28px',
                  }}
                />

                {/* TOP HEADER ROW */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '24px',
                  }}
                >
                  {/* Top Left: Logo + Brand Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {invoice.showLogo && (
                      invoice.customLogoUrl ? (
                        <img
                          src={invoice.customLogoUrl}
                          alt="Brand Logo"
                          style={{
                            width: '70px',
                            height: '70px',
                            objectFit: 'contain',
                            borderRadius: '8px',
                          }}
                        />
                      ) : (
                        <DefaultBrandLogo />
                      )
                    )}
                    <div
                      style={{
                        fontSize: '17px',
                        lineHeight: 1.28,
                        fontWeight: 700,
                        color: '#0f172a',
                        whiteSpace: 'pre-line',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {invoice.brandName}
                    </div>
                  </div>

                  {/* Top Right: Large INVOICE Title + Clickable Contact Links */}
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      {invoice.paymentStatus && invoice.paymentStatus !== 'NONE' && (
                        <span
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 800,
                            letterSpacing: '0.08em',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            textTransform: 'uppercase',
                            background:
                              invoice.paymentStatus === 'PAID'
                                ? '#dcfce7'
                                : invoice.paymentStatus === 'PARTIAL'
                                ? '#fef3c7'
                                : '#fee2e2',
                            color:
                              invoice.paymentStatus === 'PAID'
                                ? '#166534'
                                : invoice.paymentStatus === 'PARTIAL'
                                ? '#92400e'
                                : '#991b1b',
                            border:
                              invoice.paymentStatus === 'PAID'
                                ? '1px solid #86efac'
                                : invoice.paymentStatus === 'PARTIAL'
                                ? '1px solid #fcd34d'
                                : '1px solid #fca5a5',
                          }}
                        >
                          {invoice.paymentStatus === 'DUE' ? 'PAYMENT DUE' : invoice.paymentStatus}
                        </span>
                      )}
                      <div
                        style={{
                          fontSize: '40px',
                          fontWeight: 900,
                          letterSpacing: '0.04em',
                          color: '#0f172a',
                          lineHeight: 1,
                          textTransform: 'uppercase',
                        }}
                      >
                        {invoice.documentTitle}
                      </div>
                    </div>

                    <div style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.65, fontWeight: 500, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      {invoice.headerEmail && (
                        <a
                          href={`mailto:${invoice.headerEmail.trim()}`}
                          style={{ color: '#334155', textDecoration: 'none', borderBottom: '1px dotted #cbd5e1' }}
                        >
                          {invoice.headerEmail}
                        </a>
                      )}
                      {invoice.headerPhone && (
                        <a
                          href={`tel:${sanitizeTel(invoice.headerPhone)}`}
                          style={{ color: '#334155', textDecoration: 'none', borderBottom: '1px dotted #cbd5e1' }}
                        >
                          {invoice.headerPhone}
                        </a>
                      )}
                      {invoice.headerWebsite && (
                        <a
                          href={
                            invoice.headerWebsite.startsWith('http')
                              ? invoice.headerWebsite
                              : `https://${invoice.headerWebsite}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: invoice.accentColor || '#65a30d', textDecoration: 'none', fontWeight: 600 }}
                        >
                          {invoice.headerWebsite}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div style={{ height: '1px', background: '#e2e8f0', margin: '24px 0' }} />

                {/* INVOICE TO & METADATA CARD */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.35fr 1fr',
                    gap: '24px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '20px 24px',
                    marginBottom: '32px',
                  }}
                >
                  {/* Left: Client Info */}
                  <div>
                    <div
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 800,
                        color: invoice.accentColor || '#65a30d',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: '8px',
                      }}
                    >
                      {invoice.invoiceToLabel}
                    </div>
                    <div
                      style={{
                        fontSize: '16px',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '5px',
                      }}
                    >
                      {invoice.clientName}
                    </div>
                    {invoice.clientPhone && (
                      <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.5, fontWeight: 500 }}>
                        <a
                          href={`tel:${sanitizeTel(invoice.clientPhone)}`}
                          style={{ color: '#334155', textDecoration: 'none', borderBottom: '1px dotted #cbd5e1' }}
                        >
                          {invoice.clientPhone}
                        </a>
                      </div>
                    )}
                    {invoice.clientEmail && (
                      <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.5, fontWeight: 500 }}>
                        <a
                          href={`mailto:${invoice.clientEmail.trim()}`}
                          style={{ color: '#334155', textDecoration: 'none', borderBottom: '1px dotted #cbd5e1' }}
                        >
                          {invoice.clientEmail}
                        </a>
                      </div>
                    )}
                    {invoice.clientAddress && (
                      <div
                        style={{
                          fontSize: '13px',
                          color: '#475569',
                          lineHeight: 1.5,
                          whiteSpace: 'pre-line',
                          marginTop: '2px',
                        }}
                      >
                        {invoice.clientAddress}
                      </div>
                    )}
                  </div>

                  {/* Right: Order Number & Date */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      textAlign: 'right',
                      borderLeft: '1px solid #e2e8f0',
                      paddingLeft: '20px',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 800,
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          marginBottom: '4px',
                        }}
                      >
                        {invoice.orderNumberLabel}
                      </div>
                      <div
                        style={{
                          fontSize: '17px',
                          fontWeight: 800,
                          color: '#0f172a',
                          letterSpacing: '0.01em',
                        }}
                      >
                        {invoice.orderNumber}
                      </div>
                    </div>

                    <div style={{ marginTop: '14px' }}>
                      <div
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 800,
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          marginBottom: '3px',
                        }}
                      >
                        {invoice.invoiceDateLabel}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                        {invoice.invoiceDate}
                      </div>
                    </div>

                    {invoice.dueDate && (
                      <div style={{ marginTop: '10px' }}>
                        <div
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 800,
                            color: '#64748b',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: '2px',
                          }}
                        >
                          {invoice.dueDateLabel || 'DUE DATE:'}
                        </div>
                        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a' }}>
                          {invoice.dueDate}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* SERVICES / ITEMS TABLE */}
                <div
                  style={{
                    width: '100%',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                  }}
                >
                  {/* Table Header */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 20px',
                      background: '#0f172a',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#ffffff',
                    }}
                  >
                    <span>{invoice.itemColumnLabel}</span>
                    <span>{invoice.amountColumnLabel}</span>
                  </div>

                  {/* Table Rows */}
                  {invoice.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="invoice-item-row"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '15px 20px',
                        background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                        borderBottom:
                          idx === invoice.items.length - 1 ? 'none' : '1px solid #e2e8f0',
                        fontSize: '14px',
                        color: '#0f172a',
                      }}
                    >
                      <div style={{ whiteSpace: 'pre-line', lineHeight: 1.45, paddingRight: '24px', fontWeight: 500 }}>
                        {item.description}
                      </div>
                      <div
                        style={{
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          fontVariantNumeric: 'tabular-nums',
                          color: '#0f172a',
                        }}
                      >
                        {invoice.currencySymbol}
                        {formatAmount(item.amount)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* SUBTOTAL, TAX & TOTAL SUMMARY CARD + THANK YOU */}
                <div
                  className="invoice-totals-block"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '24px',
                    marginTop: '28px',
                  }}
                >
                  {/* Left: Thank You & Notes */}
                  <div style={{ paddingBottom: '6px', maxWidth: '52%' }}>
                    {invoice.thankYouText && (
                      <div>
                        <div
                          style={{
                            width: '36px',
                            height: '3px',
                            background: invoice.accentColor || '#65a30d',
                            borderRadius: '2px',
                            marginBottom: '10px',
                          }}
                        />
                        <div
                          style={{
                            fontSize: '21px',
                            fontWeight: 700,
                            color: '#0f172a',
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {invoice.thankYouText}
                        </div>
                      </div>
                    )}
                    {invoice.notesText && (
                      <div
                        style={{
                          marginTop: '10px',
                          fontSize: '12px',
                          color: '#475569',
                          lineHeight: 1.5,
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {invoice.notesText}
                      </div>
                    )}
                    {footerPushPx > 0 && invoice.nextPageNoticeText && (
                      <div
                        style={{
                          marginTop: '10px',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          fontStyle: 'italic',
                          color: '#64748b',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '4px 9px',
                          borderRadius: '5px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                        }}
                      >
                        <span>↪</span>
                        <span>{invoice.nextPageNoticeText}</span>
                      </div>
                    )}
                  </div>

                  {/* Right: Totals Card */}
                  <div
                    style={{
                      width: '275px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '16px 20px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: '10px',
                        fontSize: '13px',
                        color: '#475569',
                      }}
                    >
                      <span style={{ fontWeight: 700, letterSpacing: '0.04em' }}>
                        {invoice.subtotalLabel}
                      </span>
                      <span style={{ fontWeight: 700, color: '#0f172a', fontVariantNumeric: 'tabular-nums' }}>
                        {invoice.currencySymbol}
                        {formatAmount(computedSubtotal)}
                      </span>
                    </div>

                    {invoice.showTax && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingBottom: '12px',
                          fontSize: '13px',
                          color: '#475569',
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>
                          {invoice.taxLabel} ({invoice.taxPercent}%)
                        </span>
                        <span style={{ fontWeight: 600, color: '#0f172a', fontVariantNumeric: 'tabular-nums' }}>
                          {invoice.currencySymbol}
                          {formatAmount(taxAmount)}
                        </span>
                      </div>
                    )}

                    <div style={{ height: '1px', background: '#cbd5e1', marginBottom: '12px' }} />

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '17px',
                        fontWeight: 800,
                        color: '#0f172a',
                      }}
                    >
                      <span>{invoice.totalLabel}</span>
                      <span
                        style={{
                          fontVariantNumeric: 'tabular-nums',
                          color: invoice.accentColor || '#65a30d',
                          fontSize: '19px',
                        }}
                      >
                        {invoice.currencySymbol}
                        {formatAmount(computedTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM FOOTER: BANK DETAILS & COMPANY DETAILS CARDS */}
              <div
                ref={footerRef}
                className="invoice-footer-block"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginTop: `${42 + footerPushPx}px`,
                  paddingTop: '20px',
                  borderTop: '1px solid #e2e8f0',
                }}
              >
                {/* Left: Bank Details */}
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      color: '#0f172a',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '8px',
                      paddingBottom: '6px',
                      borderBottom: `2px solid ${invoice.accentColor || '#65a30d'}`,
                      display: 'inline-block',
                    }}
                  >
                    {invoice.bankDetailsTitle}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                    {invoice.bankDetailsLines.map((line, i) => (
                      <div key={i} style={{ minHeight: line === '' ? '8px' : 'auto' }}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Company Details */}
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '16px 18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      color: '#0f172a',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '8px',
                      paddingBottom: '6px',
                      borderBottom: `2px solid ${invoice.accentColor || '#65a30d'}`,
                      display: 'inline-block',
                    }}
                  >
                    {invoice.companyDetailsTitle}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                    {invoice.companyDetailsLines.map((line, i) => (
                      <div key={i} style={{ minHeight: line === '' ? '8px' : 'auto' }}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default InvoiceGeneratorPage;
