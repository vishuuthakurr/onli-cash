"use client";

import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#0A1628]" strokeWidth={3} />
            </div>
            <span className="text-lg font-bold">
              Onli<span className="text-gradient">Cash</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Legal
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-600 text-sm">
            © 2026 Onli-Cash. All rights reserved.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-gray-600 text-xs text-center leading-relaxed max-w-3xl mx-auto">
            <strong>Disclaimer:</strong> Onli-Cash is a platform connecting
            individuals for voluntary peer-to-peer cash exchanges. We are not a
            bank, NBFC, or payment processor. All digital transactions are
            processed through RBI-regulated UPI channels. Users must comply with
            all applicable Indian laws including FEMA, PMLA, and IT Act. KYC
            verification is mandatory. Transaction limits apply.
          </p>
        </div>
      </div>
    </footer>
  );
}
