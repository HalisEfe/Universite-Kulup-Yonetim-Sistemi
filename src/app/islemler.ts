'use server'

import db from '@/lib/veritabani';
import { revalidatePath } from 'next/cache';

export async function kulubeKatil(oncekiDurum: any, formData: FormData) {
    const clubId = formData.get('clubId');
    const fullName = formData.get('fullName');
    const studentId = formData.get('studentId');
    const phone = formData.get('phone');

    // Basit doğrulama
    if (!clubId || !fullName || !studentId) {
        return { success: false, message: 'Lütfen Ad Soyad ve Öğrenci No alanlarını doldurun.' };
    }

    try {
        // Mevcut başvuru kontrolü
        const mevcut = db.prepare(`
            SELECT id FROM members 
            WHERE club_id = ? AND (student_id = ? OR phone = ? OR full_name = ?)
        `).get(clubId, studentId, phone, fullName);

        if (mevcut) {
            return { success: false, message: 'Bu kulübe zaten başvurdunuz veya üyesiniz.' };
        }

        // 'pending' (beklemede) durumu ile ekle
        const ifade = db.prepare('INSERT INTO members (full_name, student_id, phone, club_id, status) VALUES (?, ?, ?, ?, ?)');
        ifade.run(fullName, studentId, phone, clubId, 'pending');

        revalidatePath(`/kulupler`);
        return { success: true, message: 'Başvurunuz alındı! Yönetici onayı bekleniyor.' };
    } catch (hata) {
        console.error('Katılım hatası:', hata);
        return { success: false, message: 'Kayıt sırasında bir hata oluştu. Tekrar deneyin.' };
    }
}
