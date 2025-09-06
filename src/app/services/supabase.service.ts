import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  supabase: SupabaseClient;
  user: User | null = null;

  constructor() {
    this.supabase = createClient("https://ysucqgbanduaogcztrsn.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzdWNxZ2JhbmR1YW9nY3p0cnNuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3Nzc4MjgsImV4cCI6MjA3MjM1MzgyOH0.OxIDJ5vFZsYcy4Hq8uUrGAbt0JlXKW5Ml2k5BDSQ6JQ");

    this.supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (!session) {
        this.user = null;
      } else {
        this.setData(session.user);
      }
    });

    this.supabase.auth.onAuthStateChange((event, session) => {
      // NO HAY SESION
      if (session == null) {
        this.user = null;
      }
      // HAY SESION
      else {
        this.setData(session.user);
      }
    });
  }

  private setData(user: User) {
    this.user = user;
  }

  async login(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
    return { data, error };
  }

  async signUp(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signUp({ email, password });
    return { data, error };
  }

  async logout() {
    await this.supabase.auth.signOut();
  }
}