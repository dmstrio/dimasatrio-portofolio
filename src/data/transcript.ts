export type CourseGrade = {
  no: number;
  code: string;
  name: string;
  sks: number;
  grade: "A" | "B" | "C" | "D" | "E";
  mutu: number;
};

export type TranscriptInfo = {
  studentName: string;
  nim: string;
  major: string;
  shift: string;
  institution: string;
  faculty: string;
  totalSks: number;
  totalMutu: number;
  gpa: number;
  honor: string;
  date: string;
  headOfDepartment: string;
  nidn: string;
  pdfPath: string;
  courses: CourseGrade[];
};

export const transcriptData: TranscriptInfo = {
  studentName: "DIMAS SATRIO NUGROHO",
  nim: "221011402791",
  major: "Teknik Informatika S1",
  shift: "Reguler A",
  institution: "Universitas Pamulang",
  faculty: "Fakultas Ilmu Komputer",
  totalSks: 146,
  totalMutu: 522.0,
  gpa: 3.58,
  honor: "Cum Laude",
  date: "4 September 2026",
  headOfDepartment: "Dr. Eng. Ahmad Musyafa, S.Kom., M.Kom.",
  nidn: "0425018609",
  pdfPath: "/transkrip-nilai-dimas-satrio.pdf",
  courses: [
    { no: 1, code: "22PAM0012", name: "PENDIDIKAN AGAMA", sks: 2, grade: "A", mutu: 8.0 },
    { no: 2, code: "22PAM0022", name: "PENDIDIKAN PANCASILA", sks: 2, grade: "B", mutu: 6.0 },
    { no: 3, code: "22PAM0032", name: "PENDIDIKAN KEWARGANEGARAAN", sks: 2, grade: "B", mutu: 6.0 },
    { no: 4, code: "22PAM0042", name: "BAHASA INDONESIA", sks: 2, grade: "A", mutu: 8.0 },
    { no: 5, code: "22PAM0052", name: "BASIC ACADEMIC ENGLISH", sks: 2, grade: "B", mutu: 6.0 },
    { no: 6, code: "22PAM0062", name: "INTERMEDIATE ACADEMIC ENGLISH", sks: 2, grade: "B", mutu: 6.0 },
    { no: 7, code: "22ILK0013", name: "ALGORITMA DAN PEMROGRAMAN I", sks: 3, grade: "A", mutu: 12.0 },
    { no: 8, code: "22ILK0022", name: "PENGANTAR TEKNOLOGI INFORMASI", sks: 2, grade: "A", mutu: 8.0 },
    { no: 9, code: "22ILK0033", name: "SISTEM OPERASI", sks: 3, grade: "B", mutu: 9.0 },
    { no: 10, code: "22ILK0042", name: "ALJABAR LINIER DAN MATRIKS", sks: 2, grade: "A", mutu: 8.0 },
    { no: 11, code: "22TIF0013", name: "KALKULUS I", sks: 3, grade: "A", mutu: 12.0 },
    { no: 12, code: "22TIF0023", name: "LOGIKA INFORMATIKA", sks: 3, grade: "B", mutu: 9.0 },
    { no: 13, code: "22TIF0033", name: "FISIKA DASAR", sks: 3, grade: "B", mutu: 9.0 },
    { no: 14, code: "22TIF0043", name: "KALKULUS II", sks: 3, grade: "B", mutu: 9.0 },
    { no: 15, code: "22TIF0052", name: "KOMPUTER DAN MASYARAKAT", sks: 2, grade: "A", mutu: 8.0 },
    { no: 16, code: "22TIF0062", name: "KOMPUTER GRAFIK", sks: 2, grade: "B", mutu: 6.0 },
    { no: 17, code: "22TIF0072", name: "KOMUNIKASI DATA", sks: 2, grade: "A", mutu: 8.0 },
    { no: 18, code: "22TIF0082", name: "PENGANTAR APLIKASI KOMPUTER", sks: 2, grade: "A", mutu: 8.0 },
    { no: 19, code: "22TIF0093", name: "STATISTIKA DAN PROBABILITAS", sks: 3, grade: "A", mutu: 12.0 },
    { no: 20, code: "22TIF0103", name: "STRUKTUR DATA", sks: 3, grade: "A", mutu: 12.0 },
    { no: 21, code: "22TIF0113", name: "ALGORITMA DAN PEMROGRAMAN II", sks: 3, grade: "A", mutu: 12.0 },
    { no: 22, code: "22TIF0122", name: "GRAPH TERAPAN", sks: 2, grade: "A", mutu: 8.0 },
    { no: 23, code: "22TIF0133", name: "JARINGAN KOMPUTER", sks: 3, grade: "A", mutu: 12.0 },
    { no: 24, code: "22TIF0142", name: "MATEMATIKA DISKRIT", sks: 2, grade: "A", mutu: 8.0 },
    { no: 25, code: "22TIF0152", name: "SISTEM BERKAS", sks: 2, grade: "A", mutu: 8.0 },
    { no: 26, code: "22TIF0162", name: "DATA MINING", sks: 2, grade: "A", mutu: 8.0 },
    { no: 27, code: "22TIF0172", name: "TEORI BAHASA DAN AUTOMATA", sks: 2, grade: "B", mutu: 6.0 },
    { no: 28, code: "22TIF0182", name: "INTERAKSI MANUSIA DENGAN KOMPUTER", sks: 2, grade: "A", mutu: 8.0 },
    { no: 29, code: "22TIF0193", name: "BASIS DATA I", sks: 3, grade: "A", mutu: 12.0 },
    { no: 30, code: "22TIF0203", name: "PEMROGRAMAN I", sks: 3, grade: "A", mutu: 12.0 },
    { no: 31, code: "22TIF0213", name: "METODE NUMERIK", sks: 3, grade: "C", mutu: 6.0 },
    { no: 32, code: "22TIF0223", name: "CLOUD COMPUTING", sks: 3, grade: "A", mutu: 12.0 },
    { no: 33, code: "22TIF0232", name: "ANALISA DAN PERANCANGAN SISTEM", sks: 2, grade: "A", mutu: 8.0 },
    { no: 34, code: "22TIF0243", name: "KECERDASAN BUATAN", sks: 3, grade: "B", mutu: 9.0 },
    { no: 35, code: "22TIF0252", name: "SISTEM INFORMASI MANAJEMEN", sks: 2, grade: "A", mutu: 8.0 },
    { no: 36, code: "22TIF0262", name: "PENGOLAHAN CITRA DIGITAL", sks: 2, grade: "B", mutu: 6.0 },
    { no: 37, code: "22TIF0272", name: "TEKNIK RISET OPERASIONAL", sks: 2, grade: "B", mutu: 6.0 },
    { no: 38, code: "22TIF0283", name: "PEMROGRAMAN WEB I", sks: 3, grade: "A", mutu: 12.0 },
    { no: 39, code: "22TIF0293", name: "METODE PENELITIAN", sks: 3, grade: "B", mutu: 9.0 },
    { no: 40, code: "22TIF0302", name: "DIGITAL ENTREPRENEURSHIP", sks: 2, grade: "A", mutu: 8.0 },
    { no: 41, code: "22TIF0312", name: "MANAJEMEN PROYEK INFORMATIKA", sks: 2, grade: "B", mutu: 6.0 },
    { no: 42, code: "22TIF0323", name: "REKAYASA PERANGKAT LUNAK", sks: 3, grade: "A", mutu: 12.0 },
    { no: 43, code: "22TIF0332", name: "KERJA PRAKTEK", sks: 2, grade: "A", mutu: 8.0 },
    { no: 44, code: "22TIF0342", name: "TEKNOLOGI INTERNET OF THINGS", sks: 2, grade: "A", mutu: 8.0 },
    { no: 45, code: "22TIF0353", name: "PEMROGRAMAN II", sks: 3, grade: "B", mutu: 9.0 },
    { no: 46, code: "22TIF0363", name: "BASIS DATA II", sks: 3, grade: "A", mutu: 12.0 },
    { no: 47, code: "22TIF0373", name: "ARSITEKTUR DAN ORGANISASI KOMPUTER", sks: 3, grade: "A", mutu: 12.0 },
    { no: 48, code: "22TIF0382", name: "KEAMANAN KOMPUTER", sks: 2, grade: "B", mutu: 6.0 },
    { no: 49, code: "22TIF0392", name: "JARINGAN NIRKABEL", sks: 2, grade: "A", mutu: 8.0 },
    { no: 50, code: "22TIF0402", name: "KECAKAPAN ANTAR PERSONAL", sks: 2, grade: "A", mutu: 8.0 },
    { no: 51, code: "22TIF0412", name: "TESTING DAN QA PERANGKAT LUNAK", sks: 2, grade: "D", mutu: 2.0 },
    { no: 52, code: "22TIF0422", name: "ETIKA PROFESI", sks: 2, grade: "B", mutu: 6.0 },
    { no: 53, code: "22TIF0433", name: "PEMROGRAMAN WEB II", sks: 3, grade: "A", mutu: 12.0 },
    { no: 54, code: "22TIF0443", name: "MOBILE PROGRAMMING", sks: 3, grade: "B", mutu: 9.0 },
    { no: 55, code: "22TIF1013", name: "MACHINE LEARNING", sks: 3, grade: "A", mutu: 12.0 },
    { no: 56, code: "22TIF2012", name: "SISTEM PENDUKUNG KEPUTUSAN", sks: 2, grade: "B", mutu: 6.0 },
    { no: 57, code: "22TIF3012", name: "TEKNIK KOMPILASI", sks: 2, grade: "B", mutu: 6.0 },
    { no: 58, code: "22TIF4012", name: "E-COMMERCE", sks: 2, grade: "A", mutu: 8.0 },
    { no: 59, code: "22TIF5016", name: "SKRIPSI", sks: 6, grade: "A", mutu: 24.0 },
  ],
};
