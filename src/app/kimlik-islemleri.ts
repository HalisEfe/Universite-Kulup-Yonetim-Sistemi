'use server'

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function girisYap(oncekiDurum: any, formData: FormData) {
    const kadi = formData.get('username');
    const sifre = formData.get('password');

    // Demo amaçlı basit kontrol
    if (kadi === 'admin' && sifre === '1234') {
        const cerezDeposu = await cookies();
        cerezDeposu.set('admin_session', 'true', { httpOnly: true, path: '/' });
        redirect('/yonetim');
    } else {
        return { success: false, message: 'Hatalı kullanıcı adı veya şifre!' };
    }
}

export async function cikisYap() {
    const cerezDeposu = await cookies();
    cerezDeposu.delete('admin_session');
    redirect('/giris');
}
