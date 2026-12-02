import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy } from './proxy';

const BASE = 'http://localhost:5184';

function visit(path: string, headers: Record<string, string> = {}) {
  return proxy(new NextRequest(new URL(path, BASE), { headers }));
}

function redirectsTo(path: string, headers: Record<string, string> = {}) {
  const response = visit(path, headers);
  return response?.status === 307 ? response.headers.get('location')?.replace(BASE, '') : null;
}

describe('language redirect', () => {
  it('sends visitors from the region to Serbian and everyone else to English', () => {
    expect(redirectsTo('/', { 'accept-language': 'sr-RS,sr;q=0.9,en;q=0.8' })).toBe('/sr');
    expect(redirectsTo('/', { 'accept-language': 'hr-HR' })).toBe('/sr');
    expect(redirectsTo('/', { 'accept-language': 'de-DE,de;q=0.9' })).toBe('/en');
    expect(redirectsTo('/')).toBe('/en');
  });

  it('keeps the rest of the path, so unknown addresses end on the right 404', () => {
    expect(redirectsTo('/galerija', { 'accept-language': 'sr' })).toBe('/sr/galerija');
    expect(redirectsTo('/wp-login.php', { 'accept-language': 'en' })).toBe('/en/wp-login.php');
  });

  it('leaves pages that already have a language alone', () => {
    expect(visit('/sr')).toBeUndefined();
    expect(visit('/en/anything')).toBeUndefined();
  });
});

describe('admin protection', () => {
  it('sends /admin to sign-in when there is no session cookie', () => {
    expect(redirectsTo('/admin')).toBe('/admin/login');
    expect(redirectsTo('/admin/inquiries/3')).toBe('/admin/login');
  });

  it('lets the sign-in page and signed-in visitors through', () => {
    expect(visit('/admin/login')).toBeUndefined();
    expect(visit('/admin', { cookie: 'better-auth.session_token=abc.def' })).toBeUndefined();
  });

  it('does not treat /administration as the admin', () => {
    expect(redirectsTo('/administration', { 'accept-language': 'en' })).toBe('/en/administration');
  });
});
