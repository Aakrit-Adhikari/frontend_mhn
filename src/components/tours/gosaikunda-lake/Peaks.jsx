"use client";

export default function Peaks() {
  return (
    <section className="bg-[#003366] px-5 py-20 md:px-12 xl:px-[125px]">
      <div className="mx-auto max-w-[1190px]">
        <div className="mb-[35px] text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-[#F2B632]" />
            <p className="font-manrope text-[10px] font-bold uppercase tracking-[0.45em] text-[#F2B632]">
              Sacred Alpine Journey
            </p>
          </div>

          <h2 className="font-fraunces text-[38px] font-bold leading-[0.9] tracking-[-0.04em] md:text-[52px]">
            <span className="block text-white">Places You&rsquo;ll Meet</span>
            <span className="block text-[#F2B632]">Along the Journey.</span>
          </h2>
        </div>

        <div className="relative h-[520px] overflow-hidden bg-[#002846] md:h-[767px]">
          <svg
            viewBox="0 0 1190 767"
            className="absolute inset-0 h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* grid */}
            <g opacity="0.18">
              <path d="M0 220H1190" stroke="#1B5A83" strokeWidth="1" />
              <path d="M0 315H1190" stroke="#1B5A83" strokeWidth="1" />
              <path d="M0 410H1190" stroke="#1B5A83" strokeWidth="1" />
              <path d="M0 505H1190" stroke="#1B5A83" strokeWidth="1" />
              <path d="M0 600H1190" stroke="#1B5A83" strokeWidth="1" />

              <path d="M230 130V665" stroke="#1B5A83" strokeWidth="1" />
              <path d="M480 130V665" stroke="#1B5A83" strokeWidth="1" />
              <path d="M730 130V665" stroke="#1B5A83" strokeWidth="1" />
              <path d="M980 130V665" stroke="#1B5A83" strokeWidth="1" />
            </g>

            {/* region labels */}
            <g
              fontFamily="Manrope, sans-serif"
              fontSize="14"
              fontWeight="700"
              fill="#6f8798"
              opacity="0.28"
            >
              <text x="132" y="212">Kathmandu Valley</text>
              <text x="345" y="242">Langtang Region</text>
              <text x="612" y="236">Alpine Lake Zone</text>
              <text x="862" y="250">Gosaikunda Area</text>
            </g>

            {/* large route base */}
            <path
              d="M42 421L137 389L198 403L260 374L323 394L380 360L432 376L498 342L568 366L638 336L710 356L780 337L875 348L974 365L1112 398L1106 458C1004 476 893 476 757 467L603 456L430 448L265 440L76 433L42 421Z"
              fill="#003C68"
              fillOpacity="0.36"
              stroke="#0B5A91"
              strokeWidth="2"
            />

            {/* top mountain line */}
            <path
              d="M42 421L137 389L198 403L260 374L323 394L380 360L432 376L498 342L568 366L638 336L710 356L780 337L875 348L974 365L1112 398"
              stroke="#0B5A91"
              strokeWidth="2"
              opacity="0.85"
            />

            {/* left lower edge */}
            <path
              d="M42 421L76 433L265 440L430 448L603 456L757 467L893 476L1004 476L1106 458"
              stroke="#0B5A91"
              strokeWidth="2"
              opacity="0.75"
            />

            {/* dashed flight lines */}
            <g
              stroke="#55748A"
              strokeWidth="1.2"
              strokeDasharray="7 8"
              opacity="0.35"
            >
              <path d="M178 322L632 452" />
              <path d="M328 358L632 452" />
              <path d="M404 396L632 452" />
              <path d="M672 364L632 452" />
              <path d="M920 375L632 452" />
            </g>

            {/* points */}
            <g>
              <ellipse cx="178" cy="322" rx="12.5" ry="7.5" fill="#8BA1B2" opacity="0.78" />
              <text
                x="202"
                y="306"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.82"
              >
                Shivapuri Hills
              </text>
            </g>

            <g>
              <ellipse cx="328" cy="358" rx="12.5" ry="7.5" fill="#8BA1B2" opacity="0.78" />
              <text
                x="352"
                y="343"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.82"
              >
                Langtang Valley
              </text>
            </g>

            <g>
              <ellipse cx="404" cy="396" rx="12.5" ry="7.5" fill="#8BA1B2" opacity="0.78" />
              <text
                x="428"
                y="381"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.82"
              >
                Ganesh Himal
              </text>
            </g>

            <g>
              <ellipse cx="672" cy="364" rx="12.5" ry="7.5" fill="#8BA1B2" opacity="0.78" />
              <text
                x="586"
                y="348"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.82"
              >
                Langtang Lirung
              </text>
            </g>

            <g>
              <ellipse cx="920" cy="375" rx="12.5" ry="7.5" fill="#8BA1B2" opacity="0.78" />
              <text
                x="824"
                y="359"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.82"
              >
                Gosaikunda Lake
              </text>
            </g>

            {/* Kathmandu active point */}
            <g>
              <ellipse
                cx="632"
                cy="452"
                rx="35"
                ry="23"
                fill="#00213A"
                stroke="#F2B632"
                strokeWidth="1"
                opacity="0.85"
              />
              <ellipse cx="632" cy="452" rx="17" ry="11" fill="#F2B632" />

              <text
                x="532"
                y="436"
                fontFamily="Manrope, sans-serif"
                fontSize="16"
                fill="#9EB0BD"
                opacity="0.9"
              >
                Kathmandu
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}