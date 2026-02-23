'use server'

import db from '@/lib/veritabani';
import { revalidatePath } from 'next/cache';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function duyuruOlustur(formData: FormData) {
    const clubId = formData.get('clubId');
    const title = formData.get('title');
    const content = formData.get('content');

    if (!clubId || !title || !content) {
        return { success: false, message: 'Tüm alanları doldurun.' };
    }

    try {
        const ifade = db.prepare('INSERT INTO announcements (title, content, club_id) VALUES (?, ?, ?)');
        ifade.run(title, content, clubId);

        revalidatePath('/yonetim');
        revalidatePath('/kulupler');
        return { success: true, message: 'Duyuru yayınlandı.' };
    } catch (hata) {
        return { success: false, message: 'Hata oluştu.' };
    }
}

export async function uyeSil(formData: FormData) {
    const memberId = formData.get('memberId');
    const clubId = formData.get('clubId');

    if (!memberId) return;

    try {
        const uye = db.prepare('SELECT status FROM members WHERE id = ?').get(memberId) as any;

        db.prepare('DELETE FROM members WHERE id = ?').run(memberId);

        if (uye && uye.status === 'approved') {
            db.prepare('UPDATE clubs SET member_count = member_count - 1 WHERE id = ?').run(clubId);
        }

        revalidatePath('/yonetim');
    } catch (e) {
        console.error(e);
    }
}

export async function uyeOnayla(formData: FormData) {
    const memberId = formData.get('memberId');
    const clubId = formData.get('clubId');

    if (!memberId) return;

    try {
        db.prepare("UPDATE members SET status = 'approved' WHERE id = ?").run(memberId);
        db.prepare('UPDATE clubs SET member_count = member_count + 1 WHERE id = ?').run(clubId);

        revalidatePath('/yonetim');
    } catch (e) { console.error(e); }
}

export async function uyeReddet(formData: FormData) {
    const memberId = formData.get('memberId');
    if (!memberId) return;

    try {
        db.prepare('DELETE FROM members WHERE id = ?').run(memberId);
        revalidatePath('/yonetim');
    } catch (e) { console.error(e); }
}

export async function danismanGuncelle(formData: FormData) {
    const clubId = formData.get('clubId');
    const advisor = formData.get('advisor');

    if (!clubId || !advisor) return;

    try {
        const ifade = db.prepare('UPDATE clubs SET advisor = ? WHERE id = ?');
        ifade.run(advisor, clubId);

        revalidatePath('/yonetim');
        revalidatePath('/kulupler');
    } catch (e) {
        console.error(e);
    }
}

export async function kulupOlustur(formData: FormData) {
    const name = formData.get('name') as string;
    const description = formData.get('description');
    const category = formData.get('category');

    if (!name) return;

    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    try {
        db.prepare('INSERT INTO clubs (name, slug, description, category) VALUES (?, ?, ?, ?)').run(name, slug, description, category);
        revalidatePath('/');
        revalidatePath('/yonetim');
    } catch (e) {
        console.error(e);
    }
}

export async function kulupSil(formData: FormData) {
    const clubId = formData.get('clubId');
    if (!clubId) return;

    try {
        db.prepare('DELETE FROM clubs WHERE id = ?').run(clubId);
        revalidatePath('/');
        revalidatePath('/yonetim');
    } catch (e) { console.error(e); }
}

export async function etkinlikOlustur(formData: FormData) {
    const title = formData.get('title');
    const clubId = formData.get('clubId');
    const location = formData.get('location');
    const event_date = formData.get('event_date');
    const time = formData.get('time');
    const description = formData.get('description');

    if (!title || !event_date || !clubId) return;

    try {
        const kulup = db.prepare('SELECT name FROM clubs WHERE id = ?').get(clubId) as any;
        const club_name = kulup ? kulup.name : 'Bilinmeyen Kulüp';

        db.prepare('INSERT INTO events (title, club_name, club_id, location, event_date, time, description) VALUES (?, ?, ?, ?, ?, ?, ?)').run(title, club_name, clubId, location, event_date, time, description);
        revalidatePath('/yonetim');
        revalidatePath('/etkinlikler');
    } catch (e) { console.error(e); }
}

export async function etkinlikSil(formData: FormData) {
    const id = formData.get('id');
    try {
        db.prepare('DELETE FROM events WHERE id = ?').run(id);
        revalidatePath('/yonetim');
        revalidatePath('/etkinlikler');
    } catch (e) { console.error(e); }
}

export async function belgeYukle(formData: FormData) {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const file = formData.get('file') as File;

    if (!title || !file || file.size === 0) return;

    try {
        const uploadDir = path.join(process.cwd(), 'public/uploads');
        try { await mkdir(uploadDir, { recursive: true }); } catch (e) { }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const guvenliIsim = file.name.replace(/\s+/g, '_');
        const dosyaAdi = `${Date.now()}-${guvenliIsim}`;
        const dosyaYolu = path.join(uploadDir, dosyaAdi);

        await writeFile(dosyaYolu, buffer);

        const url = `/uploads/${dosyaAdi}`;
        const type = path.extname(file.name).replace('.', '').toUpperCase() || 'DOSYA';

        let size = '';
        if (file.size < 1024 * 1024) {
            size = (file.size / 1024).toFixed(1) + ' KB';
        } else {
            size = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
        }

        db.prepare('INSERT INTO documents (title, description, type, size, url) VALUES (?, ?, ?, ?, ?)').run(title, description, type, size, url);

        revalidatePath('/yonetim');
        revalidatePath('/belgeler');
    } catch (e) { console.error(e); }
}

export async function belgeSil(formData: FormData) {
    const id = formData.get('id');
    try {
        db.prepare('DELETE FROM documents WHERE id = ?').run(id);
        revalidatePath('/yonetim');
        revalidatePath('/belgeler');
    } catch (e) { console.error(e); }
}
