$cssAppend = @"

/* === COMPREHENSIVE RESPONSIVE DESIGN === */
@media (max-width: 1200px) {
  .hero h1 span { font-size: 90px !important; }
}

@media (max-width: 1024px) {
  /* Grid Resets */
  .grid, .t-grid, .s-grid, .footer-grid { grid-template-columns: repeat(2, 1fr) !important; }
  [style*="grid-template-columns: repeat(3, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
  [style*="grid-template-columns: 1fr 1.2fr"], [style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; gap: 40px !important; }
  [style*="grid-template-columns: 2fr 1fr 1fr 1fr"] { grid-template-columns: repeat(2, 1fr) !important; }
  .hero h1 span { font-size: 70px !important; }
  .nav-links { display: none !important; } /* Hide on tablet/mobile for clean UI unless hamburger is built */
  .header-action { display: none !important; }
  .navbar { justify-content: center !important; }
}

@media (max-width: 768px) {
  .brand-logo-img { height: 80px !important; }
  header.scrolled .brand-logo-img { height: 60px !important; }
  
  .grid, .t-grid, .s-grid, .footer-grid { grid-template-columns: 1fr !important; }
  [style*="grid-template-columns: repeat(3, 1fr)"], [style*="grid-template-columns: repeat(2, 1fr)"] { grid-template-columns: 1fr !important; }
  [style*="grid-template-columns: 2fr 1fr 1fr 1fr"] { grid-template-columns: 1fr !important; }
  
  section { padding: 60px 0 !important; }
  .hero h1 span { font-size: 46px !important; }
  .hero p { font-size: 16px !important; }
  h2[style*="font-size: 56px"], h2[style*="font-size: 50px"], h2[style*="font-size: 48px"] { font-size: 32px !important; }
  .container { padding: 0 20px !important; }
  
  .counter-box { text-align: center !important; border-left: none !important; border-top: 3px solid var(--primary-red); padding-left: 0 !important; padding-top: 20px !important; }
  [style*="display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 80px;"] { grid-template-columns: 1fr !important; gap: 30px !important; margin-top: 40px !important; }
  
  .footer-grid > div { text-align: center; }
  
  .t-spotlight { padding: 40px 20px; }
  .t-spotlight p { font-size: 18px; margin-bottom: 30px; }
  .t-spotlight i.large-quote { font-size: 60px; right: 20px; top: -30px; }
}
"@

Add-Content -Path "d:\brikon\style.css" -Value $cssAppend

$htmlCssAppend = @"
        /* RESPONSIVE FOR INDIVIDUAL PAGES */
        @media (max-width: 1024px) {
            .editorial, .location { grid-template-columns: 1fr !important; }
            .amenity-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
            .hero h1 { font-size: 42px !important; }
            .hero-stats { flex-direction: column; gap: 20px; border-top: none; }
            .hero-stat { border-bottom: 1px solid var(--border); padding-bottom: 10px; }
            .gallery-main img { height: 350px !important; }
            .editorial, .location { grid-template-columns: 1fr !important; gap: 40px !important; }
            .amenity-grid { grid-template-columns: 1fr !important; padding: 10px 20px !important;}
            .nav { padding: 15px 20px !important; flex-direction: column; gap: 15px; }
            .hero, .gallery, .editorial, .amenities, .location, .siteplan, .cta { padding-left: 20px !important; padding-right: 20px !important; }
            .editorial h2, .amenities h2, .siteplan h2, .cta h2 { font-size: 32px !important; }
            .cta-btn-outline { margin-left: 0 !important; margin-top: 15px !important; display: block; }
            .cta-btn { display: block; }
            .gallery-nav { right: 10px; bottom: 10px; }
        }
"@

$files = Get-ChildItem -Path "d:\brikon\*.html" -Exclude "index.html"
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $content = $content -replace '(?i)</style>', "$htmlCssAppend`n    </style>"
    Set-Content -Path $file.FullName -Value $content
}
