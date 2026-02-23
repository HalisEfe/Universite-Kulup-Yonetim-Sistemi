import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function kimlikKontrol() {
    const cerezDeposu = await cookies();
    const oturum = cerezDeposu.get('admin_session');
    if (!oturum) {
        redirect('/giris');
    }
}

export async function yoneticiMi() {
    const cerezDeposu = await cookies();
    return !!cerezDeposu.get('admin_session');
}
