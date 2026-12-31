import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/App.tsx : Student Portal (/student), Teacher Portal (/teacher), Admin Portal (/admin)
import { createContext, useCallback, useContext, useEffect, useRef, useState, } from "react";
import { Building2, Camera, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, Download, FileText, Image as ImageIcon, Activity, Bell, Database, KeyRound, LifeBuoy, LayoutDashboard, Loader2, LogOut, Menu, MessageSquare, Plus, Search, ShieldCheck, Trash2, Upload, User, UserCog, Users, X, } from "lucide-react";
const ROWS = [
    ["notif_title", "Notifications", "ਸੂਚਨਾਵਾਂ", "Notifications"],
    ["notif_none", "No notifications yet.", "ਹਾਲੇ ਕੋਈ ਸੂਚਨਾ ਨਹੀਂ।", "Abhi koi notification nahin hai."],
    ["notif_all_read", "Mark all read", "ਸਭ ਪੜ੍ਹੇ ਮਾਰਕ ਕਰੋ", "Sab read mark karo"],
    ["n_activity", "New activity", "ਨਵੀਂ ਗਤੀਵਿਧੀ", "Nayi activity"],
    ["n_reminder", "Reminder: submit your screenshot", "ਯਾਦ-ਪੱਤਰ: ਸਕ੍ਰੀਨਸ਼ਾਟ ਜਮ੍ਹਾਂ ਕਰੋ", "Reminder: screenshot submit karo"],
    ["n_notice", "New notice", "ਨਵਾਂ ਨੋਟਿਸ", "Naya notice"],
    ["n_doubt", "New doubt", "ਨਵਾਂ ਸਵਾਲ", "Naya doubt"],
    ["n_leave", "New leave application", "ਨਵੀਂ ਛੁੱਟੀ ਅਰਜ਼ੀ", "Nayi leave application"],
    ["allow_notif", "Allow notifications", "ਸੂਚਨਾਵਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ", "Notifications allow karo"],
    ["notif_blocked", "Notifications are blocked in your browser settings. Allow them for this site to get alerts.", "ਸੂਚਨਾਵਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗ ਵਿੱਚ ਬੰਦ ਹਨ। ਅਲਰਟ ਲਈ ਇਸ ਸਾਈਟ ਲਈ ਚਾਲੂ ਕਰੋ।", "Browser settings mein notifications block hain. Alert pane ke liye is site ke liye allow karo."],
    ["welcome_title", "Welcome to ThinkDesk!", "ThinkDesk ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ!", "ThinkDesk mein swagat hai!"],
    ["welcome_sub", "Watch a short tutorial with voice and animation.", "ਆਵਾਜ਼ ਅਤੇ ਐਨੀਮੇਸ਼ਨ ਨਾਲ ਛੋਟਾ ਟਿਊਟੋਰਿਅਲ ਵੇਖੋ।", "Voice aur animation ke saath chhota tutorial dekho."],
    ["watch_tut", "Watch tutorial", "ਟਿਊਟੋਰਿਅਲ ਵੇਖੋ", "Tutorial dekho"],
    ["tut_title", "Tutorial", "ਟਿਊਟੋਰਿਅਲ", "Tutorial"],
    ["tut_next", "Next ›", "ਅੱਗੇ ›", "Aage ›"],
    ["tut_prev", "‹ Back", "‹ ਪਿੱਛੇ", "‹ Peeche"],
    ["tut_play", "Play", "ਚਲਾਓ", "Chalao"],
    ["tut_pause", "Pause", "ਰੋਕੋ", "Roko"],
    ["tut_voice_on", "🔊 Voice on", "🔊 ਆਵਾਜ਼ ਚਾਲੂ", "🔊 Voice on"],
    ["tut_voice_off", "🔇 Voice off", "🔇 ਆਵਾਜ਼ ਬੰਦ", "🔇 Voice off"],
    ["tut_done", "Finish", "ਪੂਰਾ", "Khatam"],
    ["tut_step", "Step {a} of {b}", "ਕਦਮ {a} / {b}", "Step {a} / {b}"],
    ["tut_close", "Close", "ਬੰਦ ਕਰੋ", "Band karo"],
    ["submitted_of", "{a} of {b} students submitted", "{b} ਵਿੱਚੋਂ {a} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਜਮ੍ਹਾਂ ਕੀਤਾ", "{b} mein se {a} students ne submit kiya"],
    ["late_n", "{n} late", "{n} ਦੇਰ ਨਾਲ", "{n} late"],
    ["notify_pending_n", "Notify {n} students who haven't submitted", "ਜਮ੍ਹਾਂ ਨਾ ਕਰਨ ਵਾਲੇ {n} ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸੂਚਨਾ ਭੇਜੋ", "Jinhone submit nahin kiya aise {n} students ko notification bhejo"],
    ["show_pending", "Show students who haven't submitted", "ਜਮ੍ਹਾਂ ਨਾ ਕਰਨ ਵਾਲੇ ਵੇਖੋ", "Jinhone submit nahin kiya unhe dekho"],
    ["hide_pending", "Hide the list", "ਸੂਚੀ ਲੁਕਾਓ", "List chhupao"],
    ["notified_n", "Notification sent to {n} students.", "{n} ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸੂਚਨਾ ਭੇਜੀ ਗਈ।", "{n} students ko notification bhej diya."],
    ["view_subs", "View screenshots", "ਸਕ੍ਰੀਨਸ਼ਾਟ ਵੇਖੋ", "Screenshots dekho"],
    ["all_done", "Everyone has submitted. 🎉", "ਸਭ ਨੇ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤਾ। 🎉", "Sabne submit kar diya. 🎉"],
    ["refresh", "Refresh", "ਤਾਜ਼ਾ ਕਰੋ", "Refresh"],
    ["bar_acts", "Activities by status", "ਸਥਿਤੀ ਅਨੁਸਾਰ ਗਤੀਵਿਧੀਆਂ", "Status ke hisaab se activities"],
    ["bar_subs", "Screenshots: on time vs late", "ਸਕ੍ਰੀਨਸ਼ਾਟ: ਸਮੇਂ ਸਿਰ ਅਤੇ ਦੇਰ ਨਾਲ", "Screenshots: time par vs late"],
    ["bar_leaves", "Leaves: now, upcoming, past", "ਛੁੱਟੀਆਂ: ਹੁਣ, ਆਉਣ ਵਾਲੀਆਂ, ਲੰਘੀਆਂ", "Leaves: abhi, aane wali, beet gayi"],
    ["bar_doubts", "Doubts", "ਸਵਾਲ", "Doubts"],
    ["bar_photos", "Student photos", "ਵਿਦਿਆਰਥੀ ਫ਼ੋਟੋਆਂ", "Student photos"],
    ["bar_tickets", "Support requests by status", "ਸਥਿਤੀ ਅਨੁਸਾਰ ਸਹਾਇਤਾ ਬੇਨਤੀਆਂ", "Status ke hisaab se support requests"],
    ["on_time", "On time", "ਸਮੇਂ ਸਿਰ", "Time par"],
    ["l_now", "Now", "ਹੁਣ", "Abhi"],
    ["l_up", "Upcoming", "ਆਉਣ ਵਾਲੀਆਂ", "Aane wali"],
    ["l_past", "Past", "ਲੰਘੀਆਂ", "Beet gayi"],
    ["p_yes", "With photo", "ਫ਼ੋਟੋ ਨਾਲ", "Photo ke saath"],
    ["p_no", "No photo", "ਫ਼ੋਟੋ ਬਿਨਾਂ", "Bina photo"],
    ["app", "School Activity & Leave Portal", "ਸਕੂਲ ਗਤੀਵਿਧੀ ਅਤੇ ਛੁੱਟੀ ਪੋਰਟਲ", "School Activity & Leave Portal"],
    ["student", "Student", "ਵਿਦਿਆਰਥੀ", "Student"],
    ["teacher", "Teacher", "ਅਧਿਆਪਕ", "Teacher"],
    ["admin", "Admin", "ਐਡਮਿਨ", "Admin"],
    ["login", "Login", "ਲਾਗਇਨ", "Login"],
    ["logout", "Logout", "ਲਾਗਆਊਟ", "Logout"],
    ["roll", "Roll number", "ਰੋਲ ਨੰਬਰ", "Roll number"],
    ["password", "Password", "ਪਾਸਵਰਡ", "Password"],
    ["epid", "e-Punjab ID", "ਈ-ਪੰਜਾਬ ਆਈਡੀ", "e-Punjab ID"],
    ["dob", "Date of birth", "ਜਨਮ ਮਿਤੀ", "Date of birth"],
    ["first_time", "Is this my first time logging in?", "ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ?", "Kya ye meri pehli baar login hai?"],
    ["first_help", "Enter e-Punjab ID and date of birth too.", "ਈ-ਪੰਜਾਬ ਆਈਡੀ ਅਤੇ ਜਨਮ ਮਿਤੀ ਵੀ ਭਰੋ।", "e-Punjab ID aur date of birth bhi bharo."],
    ["name", "Student name", "ਵਿਦਿਆਰਥੀ ਦਾ ਨਾਮ", "Student ka naam"],
    ["father", "Father's name", "ਪਿਤਾ ਦਾ ਨਾਮ", "Father ka naam"],
    ["class", "Class", "ਜਮਾਤ", "Class"],
    ["section", "Section", "ਸੈਕਸ਼ਨ", "Section"],
    ["mobile", "Mobile number", "ਮੋਬਾਈਲ ਨੰਬਰ", "Mobile number"],
    ["photo", "Photograph", "ਫੋਟੋ", "Photo"],
    ["save", "Save", "ਸੇਵ ਕਰੋ", "Save karo"],
    ["cancel", "Cancel", "ਰੱਦ ਕਰੋ", "Cancel"],
    ["submit", "Submit", "ਜਮ੍ਹਾਂ ਕਰੋ", "Submit karo"],
    ["close_btn", "Close", "ਬੰਦ ਕਰੋ", "Band karo"],
    ["retry", "Try again", "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ", "Dobara try karo"],
    ["activities", "Activities", "ਗਤੀਵਿਧੀਆਂ", "Activities"],
    ["leave", "Leave", "ਛੁੱਟੀ", "Leave"],
    ["profile", "Profile", "ਪ੍ਰੋਫਾਈਲ", "Profile"],
    ["no_activities", "No activities yet.", "ਅਜੇ ਕੋਈ ਗਤੀਵਿਧੀ ਨਹੀਂ।", "Abhi koi activity nahi hai."],
    ["subject", "Subject", "ਵਿਸ਼ਾ", "Subject"],
    ["start", "Leave start date", "ਛੁੱਟੀ ਸ਼ੁਰੂ ਮਿਤੀ", "Leave start date"],
    ["end", "Leave end date", "ਛੁੱਟੀ ਆਖਰੀ ਮਿਤੀ", "Leave end date"],
    ["reason", "Reason for leave", "ਛੁੱਟੀ ਦਾ ਕਾਰਨ", "Leave ka reason"],
    ["attachment", "Supporting document / image", "ਸਹਾਇਕ ਦਸਤਾਵੇਜ਼ / ਫੋਟੋ", "Supporting document / image"],
    ["optional", "optional", "ਵਿਕਲਪਿਕ", "optional"],
    ["file_rules", "JPG, PNG, WEBP or PDF, max 10 MB", "JPG, PNG, WEBP ਜਾਂ PDF, ਵੱਧ ਤੋਂ ਵੱਧ 10 MB", "JPG, PNG, WEBP ya PDF, max 10 MB"],
    ["img_rules", "JPG, PNG or WEBP image, max 10 MB", "JPG, PNG ਜਾਂ WEBP ਫੋਟੋ, ਵੱਧ ਤੋਂ ਵੱਧ 10 MB", "JPG, PNG ya WEBP image, max 10 MB"],
    ["deadline", "Deadline", "ਆਖਰੀ ਸਮਾਂ", "Deadline"],
    ["posted", "Posted", "ਪੋਸਟ ਕੀਤਾ", "Posted"],
    ["instructions", "Instructions", "ਹਦਾਇਤਾਂ", "Instructions"],
    ["description", "Description", "ਵੇਰਵਾ", "Description"],
    ["reference", "Reference file", "ਹਵਾਲਾ ਫਾਈਲ", "Reference file"],
    ["submitted", "Submitted", "ਜਮ੍ਹਾਂ ਹੋ ਗਿਆ", "Submitted"],
    ["pending", "Not submitted", "ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੋਇਆ", "Submit nahi hua"],
    ["late", "Late", "ਦੇਰ ਨਾਲ", "Late"],
    ["closed", "Closed", "ਬੰਦ", "Closed"],
    ["upload_shot", "Upload screenshot", "ਸਕ੍ਰੀਨਸ਼ਾਟ ਅਪਲੋਡ ਕਰੋ", "Screenshot upload karo"],
    ["resubmit", "Submit again (replaces old one)", "ਦੁਬਾਰਾ ਜਮ੍ਹਾਂ ਕਰੋ (ਪੁਰਾਣਾ ਬਦਲੇਗਾ)", "Dobara submit karo (purana replace hoga)"],
    ["choose_file", "Choose file", "ਫਾਈਲ ਚੁਣੋ", "File chuno"],
    ["uploading", "Uploading", "ਅਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ", "Upload ho raha hai"],
    ["done_shot", "Screenshot submitted successfully.", "ਸਕ੍ਰੀਨਸ਼ਾਟ ਸਫਲਤਾ ਨਾਲ ਜਮ੍ਹਾਂ ਹੋਇਆ।", "Screenshot submit ho gaya."],
    ["done_leave", "Leave application submitted.", "ਛੁੱਟੀ ਦੀ ਅਰਜ਼ੀ ਜਮ੍ਹਾਂ ਹੋ ਗਈ।", "Leave application submit ho gayi."],
    ["app_id", "Application ID", "ਅਰਜ਼ੀ ਆਈਡੀ", "Application ID"],
    ["my_leaves", "My applications", "ਮੇਰੀਆਂ ਅਰਜ਼ੀਆਂ", "Meri applications"],
    ["no_leaves", "No leave applications.", "ਕੋਈ ਛੁੱਟੀ ਦੀ ਅਰਜ਼ੀ ਨਹੀਂ।", "Koi leave application nahi."],
    ["auto_info", "Your details (filled automatically)", "ਤੁਹਾਡੇ ਵੇਰਵੇ (ਆਪਣੇ ਆਪ ਭਰੇ)", "Aapki details (automatic bhari hui)"],
    ["old_pw", "Current password", "ਮੌਜੂਦਾ ਪਾਸਵਰਡ", "Current password"],
    ["new_pw", "New password (min 8)", "ਨਵਾਂ ਪਾਸਵਰਡ (ਘੱਟੋ-ਘੱਟ 8)", "Naya password (min 8)"],
    ["confirm_pw", "Confirm new password", "ਨਵਾਂ ਪਾਸਵਰਡ ਦੁਬਾਰਾ ਲਿਖੋ", "Naya password dobara likho"],
    ["change_pw", "Change password", "ਪਾਸਵਰਡ ਬਦਲੋ", "Password badlo"],
    ["must_change", "Please set a new password before continuing.", "ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਓ।", "Aage badhne se pehle naya password banao."],
    ["pw_mismatch", "Passwords do not match.", "ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।", "Passwords match nahi karte."],
    ["pw_done", "Password changed.", "ਪਾਸਵਰਡ ਬਦਲ ਗਿਆ।", "Password change ho gaya."],
    ["storage_note", "We remember your roll number in this browser for faster login. If you clear browser data or use another device, just enter it again.", "ਤੇਜ਼ ਲਾਗਇਨ ਲਈ ਅਸੀਂ ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਤੁਹਾਡਾ ਰੋਲ ਨੰਬਰ ਯਾਦ ਰੱਖਦੇ ਹਾਂ। ਬ੍ਰਾਊਜ਼ਰ ਡਾਟਾ ਸਾਫ਼ ਕਰਨ ਜਾਂ ਹੋਰ ਡਿਵਾਈਸ ਵਰਤਣ 'ਤੇ ਦੁਬਾਰਾ ਭਰੋ।", "Fast login ke liye hum is browser mein aapka roll number yaad rakhte hain. Browser data clear karne ya dusra device use karne par dobara daalna padega."],
    ["update_details", "Update saved details", "ਸੇਵ ਕੀਤੇ ਵੇਰਵੇ ਅੱਪਡੇਟ ਕਰੋ", "Saved details update karo"],
    ["updated", "Details updated.", "ਵੇਰਵੇ ਅੱਪਡੇਟ ਹੋ ਗਏ।", "Details update ho gayi."],
    ["language", "Language", "ਭਾਸ਼ਾ", "Language"],
    ["dashboard", "Dashboard", "ਡੈਸ਼ਬੋਰਡ", "Dashboard"],
    ["leaves", "Leave applications", "ਛੁੱਟੀ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", "Leave applications"],
    ["submissions", "Screenshots", "ਸਕ੍ਰੀਨਸ਼ਾਟ", "Screenshots"],
    ["students", "Students", "ਵਿਦਿਆਰਥੀ", "Students"],
    ["staff", "Staff", "ਸਟਾਫ਼", "Staff"],
    ["tot_students", "Total students", "ਕੁੱਲ ਵਿਦਿਆਰਥੀ", "Total students"],
    ["tot_leaves", "Leave applications", "ਛੁੱਟੀ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", "Leave applications"],
    ["tot_acts", "Activities", "ਗਤੀਵਿਧੀਆਂ", "Activities"],
    ["tot_subs", "Screenshot submissions", "ਸਕ੍ਰੀਨਸ਼ਾਟ ਜਮ੍ਹਾਂ", "Screenshot submissions"],
    ["new_act", "New activity", "ਨਵੀਂ ਗਤੀਵਿਧੀ", "Nayi activity"],
    ["edit", "Edit", "ਸੋਧੋ", "Edit"],
    ["title", "Title", "ਸਿਰਲੇਖ", "Title"],
    ["publish", "Publish", "ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ", "Publish karo"],
    ["allow_resub", "Allow students to submit again", "ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਦੁਬਾਰਾ ਜਮ੍ਹਾਂ ਕਰਨ ਦਿਓ", "Students ko dobara submit karne do"],
    ["close_act", "Close", "ਬੰਦ ਕਰੋ", "Close karo"],
    ["reopen", "Reopen", "ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ", "Reopen karo"],
    ["archive", "Archive", "ਆਰਕਾਈਵ", "Archive"],
    ["show_archived", "Show archived", "ਆਰਕਾਈਵ ਦਿਖਾਓ", "Archived dikhao"],
    ["confirm_close", "Close this activity? Students will not be able to submit.", "ਇਹ ਗਤੀਵਿਧੀ ਬੰਦ ਕਰਨੀ ਹੈ? ਵਿਦਿਆਰਥੀ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕਰ ਸਕਣਗੇ।", "Activity close karni hai? Students submit nahi kar payenge."],
    ["confirm_archive", "Archive this activity? It will be hidden from students.", "ਇਹ ਗਤੀਵਿਧੀ ਆਰਕਾਈਵ ਕਰਨੀ ਹੈ? ਵਿਦਿਆਰਥੀਆਂ ਤੋਂ ਲੁਕ ਜਾਵੇਗੀ।", "Activity archive karni hai? Students se chhup jayegi."],
    ["search", "Search name, roll or e-Punjab ID", "ਨਾਮ, ਰੋਲ ਜਾਂ ਈ-ਪੰਜਾਬ ਆਈਡੀ ਖੋਜੋ", "Naam, roll ya e-Punjab ID search karo"],
    ["from", "From date", "ਤੋਂ ਮਿਤੀ", "From date"],
    ["to", "To date", "ਤੱਕ ਮਿਤੀ", "To date"],
    ["apply", "Apply", "ਲਾਗੂ ਕਰੋ", "Apply"],
    ["view", "View", "ਵੇਖੋ", "View"],
    ["download", "Download", "ਡਾਊਨਲੋਡ", "Download"],
    ["download_zip", "Download all (ZIP)", "ਸਾਰੇ ਡਾਊਨਲੋਡ (ZIP)", "Sab download (ZIP)"],
    ["all_acts", "All activities", "ਸਾਰੀਆਂ ਗਤੀਵਿਧੀਆਂ", "Saari activities"],
    ["submitted_on", "Submitted on", "ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਮਿਤੀ", "Submit hua"],
    ["nothing", "Nothing found.", "ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ।", "Kuch nahi mila."],
    ["add_student", "Add student", "ਵਿਦਿਆਰਥੀ ਜੋੜੋ", "Student add karo"],
    ["bulk", "Bulk upload (CSV)", "ਬਲਕ ਅਪਲੋਡ (CSV)", "Bulk upload (CSV)"],
    ["default_pw_note", "New or reset students: on the login page tick \"first time login\", enter roll number, e-Punjab ID and date of birth, then choose a new password.", "ਨਵੇਂ ਜਾਂ ਰੀਸੈੱਟ ਵਿਦਿਆਰਥੀ: ਲਾਗਇਨ ਪੰਨੇ 'ਤੇ \"ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ\" ਚੁਣੋ, ਰੋਲ ਨੰਬਰ, ਈ-ਪੰਜਾਬ ਆਈਡੀ ਅਤੇ ਜਨਮ ਮਿਤੀ ਭਰੋ, ਫਿਰ ਨਵਾਂ ਪਾਸਵਰਡ ਚੁਣੋ।", "Naye ya reset students: login page par \"first time login\" tick karo, roll number, e-Punjab ID aur date of birth bharo, phir naya password chuno."],
    ["reset_pw", "Reset password", "ਪਾਸਵਰਡ ਰੀਸੈੱਟ", "Password reset"],
    ["confirm_reset", "Reset this student's password? The student must then use \"first time login\" (roll number, e-Punjab ID, date of birth) and set a new password.", "ਇਸ ਵਿਦਿਆਰਥੀ ਦਾ ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਕਰਨਾ ਹੈ? ਫਿਰ ਵਿਦਿਆਰਥੀ ਨੂੰ \"ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ\" (ਰੋਲ ਨੰਬਰ, ਈ-ਪੰਜਾਬ ਆਈਡੀ, ਜਨਮ ਮਿਤੀ) ਵਰਤ ਕੇ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਉਣਾ ਪਵੇਗਾ।", "Is student ka password reset karna hai? Phir student ko \"first time login\" (roll number, e-Punjab ID, date of birth) se naya password banana padega."],
    ["active", "Active", "ਚਾਲੂ", "Active"],
    ["inactive", "Inactive", "ਬੰਦ", "Inactive"],
    ["username", "Username", "ਯੂਜ਼ਰਨੇਮ", "Username"],
    ["role", "Role", "ਭੂਮਿਕਾ", "Role"],
    ["add_staff", "Add teacher / admin", "ਅਧਿਆਪਕ / ਐਡਮਿਨ ਜੋੜੋ", "Teacher / admin add karo"],
    ["saved", "Saved.", "ਸੇਵ ਹੋ ਗਿਆ।", "Save ho gaya."],
    ["loading", "Loading…", "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…", "Load ho raha hai…"],
    ["school", "School", "ਸਕੂਲ", "School"],
    ["schools", "Schools", "ਸਕੂਲ", "Schools"],
    ["classes", "Classes", "ਜਮਾਤਾਂ", "Classes"],
    ["schools_classes", "Schools & classes", "ਸਕੂਲ ਅਤੇ ਜਮਾਤਾਂ", "Schools aur classes"],
    ["select_school", "Select school", "ਸਕੂਲ ਚੁਣੋ", "School chuno"],
    ["select_class", "Select class", "ਜਮਾਤ ਚੁਣੋ", "Class chuno"],
    ["all_schools", "All schools", "ਸਾਰੇ ਸਕੂਲ", "Saare schools"],
    ["all_classes", "All classes", "ਸਾਰੀਆਂ ਜਮਾਤਾਂ", "Saari classes"],
    ["class_name", "Class (example: 11th)", "ਜਮਾਤ (ਜਿਵੇਂ 11ਵੀਂ)", "Class (jaise 11th)"],
    ["section_name", "Section (example: Q)", "ਸੈਕਸ਼ਨ (ਜਿਵੇਂ Q)", "Section (jaise Q)"],
    ["school_name", "School name", "ਸਕੂਲ ਦਾ ਨਾਮ", "School ka naam"],
    ["add_school", "Add school", "ਸਕੂਲ ਜੋੜੋ", "School add karo"],
    ["add_class", "Add class", "ਜਮਾਤ ਜੋੜੋ", "Class add karo"],
    ["rename", "Rename", "ਨਾਮ ਬਦਲੋ", "Naam badlo"],
    ["students_n", "students", "ਵਿਦਿਆਰਥੀ", "students"],
    ["teachers_n", "teachers", "ਅਧਿਆਪਕ", "teachers"],
    ["assign_classes", "Classes this teacher can access", "ਇਸ ਅਧਿਆਪਕ ਦੀਆਂ ਜਮਾਤਾਂ", "Is teacher ki classes"],
    ["edit_access", "Edit access", "ਪਹੁੰਚ ਬਦਲੋ", "Access badlo"],
    ["no_class_access", "No class is assigned to you yet. Please ask the admin.", "ਤੁਹਾਨੂੰ ਅਜੇ ਕੋਈ ਜਮਾਤ ਨਹੀਂ ਦਿੱਤੀ ਗਈ। ਐਡਮਿਨ ਨੂੰ ਕਹੋ।", "Aapko abhi koi class nahi mili. Admin se kaho."],
    ["pick_class", "Please choose a class.", "ਕਿਰਪਾ ਕਰਕੇ ਜਮਾਤ ਚੁਣੋ।", "Pehle class chuno."],
    ["today", "Today", "ਅੱਜ", "Aaj"],
    ["apps_on", "applications on", "ਅਰਜ਼ੀਆਂ", "applications"],
    ["no_leaves_day", "No leave applications on this date.", "ਇਸ ਮਿਤੀ 'ਤੇ ਕੋਈ ਛੁੱਟੀ ਦੀ ਅਰਜ਼ੀ ਨਹੀਂ।", "Is date par koi leave application nahi."],
    ["send_to", "Send to classes", "ਇਹਨਾਂ ਜਮਾਤਾਂ ਲਈ", "In classes ke liye"],
    ["tot_schools", "Schools", "ਸਕੂਲ", "Schools"],
    ["tot_classes", "Classes", "ਜਮਾਤਾਂ", "Classes"],
    ["pick_one_class", "Choose at least one class.", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਜਮਾਤ ਚੁਣੋ।", "Kam se kam ek class chuno."],
    ["locked", "Includes other classes (view only)", "ਹੋਰ ਜਮਾਤਾਂ ਵੀ ਸ਼ਾਮਲ (ਸਿਰਫ਼ ਵੇਖੋ)", "Dusri classes bhi shamil (sirf dekho)"],
    ["no_classes_yet", "No classes yet.", "ਅਜੇ ਕੋਈ ਜਮਾਤ ਨਹੀਂ।", "Abhi koi class nahi."],
    ["gender", "Gender", "ਲਿੰਗ", "Gender"],
    ["g_male", "Male", "ਮਰਦ", "Male"],
    ["g_female", "Female", "ਔਰਤ", "Female"],
    ["g_other", "Other", "ਹੋਰ", "Other"],
    ["g_pns", "Prefer not to say", "ਦੱਸਣਾ ਨਹੀਂ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ", "Batana nahi chahta"],
    ["g_unset", "Not set", "ਨਿਰਧਾਰਤ ਨਹੀਂ", "Set nahi"],
    ["pick_gender", "Choose gender", "ਲਿੰਗ ਚੁਣੋ", "Gender chuno"],
    ["all_genders", "All genders", "ਸਾਰੇ", "Sab"],
    ["all_sections", "All sections", "ਸਾਰੇ ਸੈਕਸ਼ਨ", "Sab sections"],
    ["reset_filters", "Reset filters", "ਫਿਲਟਰ ਰੀਸੈੱਟ", "Filters reset"],
    ["tot_teachers", "Teachers", "ਅਧਿਆਪਕ", "Teachers"],
    ["boys", "Male students", "ਮੁੰਡੇ", "Male students"],
    ["girls", "Female students", "ਕੁੜੀਆਂ", "Female students"],
    ["others", "Other / not set", "ਹੋਰ / ਨਿਰਧਾਰਤ ਨਹੀਂ", "Other / set nahi"],
    ["open_tk", "Open requests", "ਖੁੱਲ੍ਹੀਆਂ ਬੇਨਤੀਆਂ", "Open requests"],
    ["help", "Help & Support", "ਮਦਦ ਅਤੇ ਸਹਾਇਤਾ", "Help & Support"],
    ["tickets", "Support requests", "ਸਹਾਇਤਾ ਬੇਨਤੀਆਂ", "Support requests"],
    ["new_req", "New request", "ਨਵੀਂ ਬੇਨਤੀ", "Nayi request"],
    ["subject", "Subject", "ਵਿਸ਼ਾ", "Subject"],
    ["category", "Category", "ਸ਼੍ਰੇਣੀ", "Category"],
    ["c_question", "Question", "ਸਵਾਲ", "Question"],
    ["c_technical", "Technical issue", "ਤਕਨੀਕੀ ਸਮੱਸਿਆ", "Technical issue"],
    ["c_complaint", "Complaint", "ਸ਼ਿਕਾਇਤ", "Complaint"],
    ["c_request", "Request", "ਬੇਨਤੀ", "Request"],
    ["c_other", "Other", "ਹੋਰ", "Other"],
    ["s_open", "Open", "ਖੁੱਲ੍ਹੀ", "Open"],
    ["s_in_progress", "In progress", "ਜਾਰੀ", "In progress"],
    ["s_resolved", "Resolved", "ਹੱਲ", "Resolved"],
    ["s_closed", "Closed", "ਬੰਦ", "Closed"],
    ["all_status", "All status", "ਸਾਰੀਆਂ", "Sab status"],
    ["all_roles", "All users", "ਸਾਰੇ ਵਰਤੋਂਕਾਰ", "Sab users"],
    ["reply", "Reply", "ਜਵਾਬ", "Reply"],
    ["send", "Send", "ਭੇਜੋ", "Bhejo"],
    ["no_tickets", "No requests yet.", "ਅਜੇ ਕੋਈ ਬੇਨਤੀ ਨਹੀਂ।", "Abhi koi request nahi."],
    ["my_classes_nav", "My classes", "ਮੇਰੀਆਂ ਜਮਾਤਾਂ", "Meri classes"],
    ["page", "Page", "ਪੰਨਾ", "Page"],
    ["prev", "Previous", "ਪਿਛਲਾ", "Previous"],
    ["next", "Next", "ਅਗਲਾ", "Next"],
    ["edit_staff", "Edit details", "ਵੇਰਵੇ ਸੋਧੋ", "Details edit karo"],
    ["staff_name", "Full name", "ਪੂਰਾ ਨਾਮ", "Poora naam"],
    ["created", "Created", "ਬਣਾਇਆ", "Created"],
    ["link_hint", "Tip: web links (https://…) become clickable automatically.", "ਸੁਝਾਅ: ਵੈੱਬ ਲਿੰਕ (https://…) ਆਪਣੇ ਆਪ ਕਲਿੱਕ ਕਰਨ ਯੋਗ ਬਣ ਜਾਂਦੇ ਹਨ।", "Tip: web links (https://…) apne aap clickable ho jaate hain."],
    ["shots", "Screenshots", "ਸਕ੍ਰੀਨਸ਼ਾਟ", "Screenshots"],
    ["shots_hint", "JPG, PNG or WEBP · up to {n} images · 5 MB each", "JPG, PNG ਜਾਂ WEBP · {n} ਤੱਕ ਤਸਵੀਰਾਂ · ਹਰ ਇੱਕ 5 MB ਤੱਕ", "JPG, PNG ya WEBP · {n} images tak · har ek 5 MB"],
    ["max_shots", "You can add up to {n} screenshots.", "ਤੁਸੀਂ {n} ਤੱਕ ਸਕ੍ਰੀਨਸ਼ਾਟ ਜੋੜ ਸਕਦੇ ਹੋ।", "Aap sirf {n} screenshots laga sakte ho."],
    ["i_add", "Add", "ਜੋੜੋ", "Add"],
    ["open_image", "Open full image", "ਪੂਰੀ ਤਸਵੀਰ ਖੋਲ੍ਹੋ", "Poori image kholo"],
    ["d_open", "Open", "ਖੁੱਲ੍ਹਾ", "Open"],
    ["d_answered", "Answered", "ਜਵਾਬ ਦਿੱਤਾ", "Answered"],
    ["d_resolved", "Resolved", "ਹੱਲ ਹੋ ਗਿਆ", "Resolved"],
    ["mark_open", "Reopen", "ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ", "Dobara open karo"],
    ["mark_answered", "Mark answered", "ਜਵਾਬ ਦਿੱਤਾ ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ ਕਰੋ", "Answered mark karo"],
    ["mark_resolved", "Mark resolved", "ਹੱਲ ਹੋਇਆ ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ ਕਰੋ", "Resolved mark karo"],
    ["my_doubts", "My doubts", "ਮੇਰੇ ਸਵਾਲ", "Mere doubts"],
    ["ask_doubt", "Ask a doubt", "ਸਵਾਲ ਪੁੱਛੋ", "Doubt poochho"],
    ["no_doubts", "No questions yet.", "ਹਾਲੇ ਕੋਈ ਸਵਾਲ ਨਹੀਂ।", "Abhi koi question nahi."],
    ["doubt_sent", "Your question was sent to the teacher.", "ਤੁਹਾਡਾ ਸਵਾਲ ਅਧਿਆਪਕ ਨੂੰ ਭੇਜ ਦਿੱਤਾ ਗਿਆ।", "Aapka question teacher ko bhej diya gaya."],
    ["your_question", "Your question", "ਤੁਹਾਡਾ ਸਵਾਲ", "Aapka question"],
    ["all_acts", "All activities", "ਸਾਰੀਆਂ ਗਤੀਵਿਧੀਆਂ", "Sab activities"],
    ["st_label", "Status", "ਸਥਿਤੀ", "Status"],
    ["doubts", "Doubts", "ਸਵਾਲ", "Doubts"],
    ["i_preview", "Preview (not saved yet)", "ਝਲਕ (ਹਾਲੇ ਸੇਵ ਨਹੀਂ ਹੋਈ)", "Preview (abhi save nahi hua)"],
    ["remove_photo", "Remove photo", "ਫੋਟੋ ਹਟਾਓ", "Photo hatao"],
    ["csv_empty", "The file has no rows.", "ਫ਼ਾਈਲ ਵਿੱਚ ਕੋਈ ਕਤਾਰ ਨਹੀਂ ਹੈ।", "File mein koi row nahi hai."],
    ["csv_need_epid", "The file needs an e_punjab_id column.", "ਫ਼ਾਈਲ ਵਿੱਚ e_punjab_id ਕਾਲਮ ਹੋਣਾ ਜ਼ਰੂਰੀ ਹੈ।", "File mein e_punjab_id column zaroori hai."],
    ["csv_max", "Maximum 200 rows per file.", "ਹਰ ਫ਼ਾਈਲ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ 200 ਕਤਾਰਾਂ।", "Ek file mein max 200 rows."],
    ["csv_help", "Columns (only e_punjab_id is required for existing students; empty cells never overwrite saved data):", "ਕਾਲਮ (ਮੌਜੂਦਾ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਿਰਫ਼ e_punjab_id ਜ਼ਰੂਰੀ ਹੈ; ਖਾਲੀ ਖਾਨੇ ਸੇਵ ਕੀਤਾ ਡਾਟਾ ਕਦੇ ਨਹੀਂ ਬਦਲਦੇ):", "Columns (existing students ke liye sirf e_punjab_id zaroori hai; khali cell purana data kabhi overwrite nahi karta):"],
    ["i_template", "Template", "ਟੈਂਪਲੇਟ", "Template"],
    ["rows_ready", "rows ready.", "ਕਤਾਰਾਂ ਤਿਆਰ ਹਨ।", "rows ready hain."],
    ["check_file", "Check file (preview)", "ਫ਼ਾਈਲ ਜਾਂਚੋ (ਝਲਕ)", "File check karo (preview)"],
    ["recent_imports", "Recent imports", "ਹਾਲੀਆ ਇੰਪੋਰਟ", "Pichhle imports"],
    ["i_undo", "Undo import", "ਇੰਪੋਰਟ ਵਾਪਸ ਕਰੋ", "Import undo karo"],
    ["i_undone", "Undone", "ਵਾਪਸ ਕੀਤਾ", "Undo ho gaya"],
    ["confirm_undo", "Undo this import? Updated students are restored and newly added students are deactivated.", "ਇਹ ਇੰਪੋਰਟ ਵਾਪਸ ਕਰਨੀ ਹੈ? ਅੱਪਡੇਟ ਕੀਤੇ ਵਿਦਿਆਰਥੀ ਪਹਿਲਾਂ ਵਰਗੇ ਹੋ ਜਾਣਗੇ ਅਤੇ ਨਵੇਂ ਜੋੜੇ ਵਿਦਿਆਰਥੀ ਬੰਦ ਕਰ ਦਿੱਤੇ ਜਾਣਗੇ।", "Ye import undo karein? Update hue students purane data par aayenge aur naye added students deactivate honge."],
    ["grp_new", "New students", "ਨਵੇਂ ਵਿਦਿਆਰਥੀ", "Naye students"],
    ["grp_existing", "Existing students", "ਮੌਜੂਦਾ ਵਿਦਿਆਰਥੀ", "Maujooda students"],
    ["grp_review", "Needs your review", "ਤੁਹਾਡੀ ਸਮੀਖਿਆ ਲੋੜੀਂਦੀ ਹੈ", "Aapki review chahiye"],
    ["grp_error", "Errors", "ਗਲਤੀਆਂ", "Errors"],
    ["csv_rules", "Matching: exact e-Punjab ID is trusted first. Similar students (score {h}%+ recommended update, {r}–{h}% manual review) are NEVER merged automatically.", "ਮਿਲਾਨ: ਪਹਿਲਾਂ ਬਿਲਕੁਲ ਸਹੀ ਈ-ਪੰਜਾਬ ਆਈਡੀ ਮੰਨੀ ਜਾਂਦੀ ਹੈ। ਮਿਲਦੇ-ਜੁਲਦੇ ਵਿਦਿਆਰਥੀ (ਸਕੋਰ {h}%+ ਅੱਪਡੇਟ ਦੀ ਸਿਫ਼ਾਰਸ਼, {r}–{h}% ਹੱਥੀਂ ਜਾਂਚ) ਕਦੇ ਆਪਣੇ ਆਪ ਨਹੀਂ ਮਿਲਾਏ ਜਾਂਦੇ।", "Matching: pehle exact e-Punjab ID. Milte-julte students (score {h}%+ update recommend, {r}–{h}% manual review) kabhi automatically merge nahi hote."],
    ["confidence", "Match", "ਮਿਲਾਨ", "Match"],
    ["existing_is", "Existing record", "ਮੌਜੂਦਾ ਰਿਕਾਰਡ", "Maujooda record"],
    ["act_update", "Same student – update", "ਇੱਕੋ ਵਿਦਿਆਰਥੀ – ਅੱਪਡੇਟ ਕਰੋ", "Wahi student – update"],
    ["act_create", "Different student – add new", "ਵੱਖਰਾ ਵਿਦਿਆਰਥੀ – ਨਵਾਂ ਜੋੜੋ", "Alag student – naya add"],
    ["act_skip", "Skip", "ਛੱਡੋ", "Skip"],
    ["confirm_import", "Confirm import", "ਇੰਪੋਰਟ ਪੱਕੀ ਕਰੋ", "Import confirm karo"],
    ["i_back", "Back", "ਵਾਪਸ", "Wapas"],
    ["import_done", "Import finished", "ਇੰਪੋਰਟ ਪੂਰੀ ਹੋਈ", "Import ho gaya"],
    ["i_total", "Total", "ਕੁੱਲ", "Total"],
    ["i_added", "Added", "ਜੋੜੇ ਗਏ", "Added"],
    ["i_updated", "Updated", "ਅੱਪਡੇਟ ਹੋਏ", "Updated"],
    ["i_skipped", "Skipped", "ਛੱਡੇ ਗਏ", "Skipped"],
    ["i_failed", "Failed", "ਅਸਫ਼ਲ", "Failed"],
    ["dups_prevented", "Duplicates prevented", "ਡੁਪਲੀਕੇਟ ਰੋਕੇ ਗਏ", "Duplicates roke gaye"],
    ["error_report", "Download error report", "ਗਲਤੀ ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ", "Error report download"],
    ["first_nopw", "No password needed for first login. We verify your e-Punjab ID and date of birth, then you set a new password.", "ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ ਲਈ ਪਾਸਵਰਡ ਦੀ ਲੋੜ ਨਹੀਂ। ਅਸੀਂ ਤੁਹਾਡੀ ਈ-ਪੰਜਾਬ ਆਈਡੀ ਅਤੇ ਜਨਮ ਮਿਤੀ ਜਾਂਚਾਂਗੇ, ਫਿਰ ਤੁਸੀਂ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਓਗੇ।", "Pehli baar login mein password nahi chahiye. e-Punjab ID aur date of birth se verify hoga, phir aap naya password banaoge."],
    ["start_date", "Start date (optional)", "ਸ਼ੁਰੂ ਹੋਣ ਦੀ ਮਿਤੀ (ਜ਼ਰੂਰੀ ਨਹੀਂ)", "Start date (optional)"],
    ["save_draft", "Save as draft", "ਡਰਾਫ਼ਟ ਵਜੋਂ ਸੇਵ ਕਰੋ", "Draft save karo"],
    ["st_draft", "Draft", "ਡਰਾਫ਼ਟ", "Draft"],
    ["st_published", "Active", "ਚਾਲੂ", "Active"],
    ["st_completed", "Completed", "ਮੁਕੰਮਲ", "Completed"],
    ["st_closed", "Closed", "ਬੰਦ", "Closed"],
    ["st_archived", "Archived", "ਆਰਕਾਈਵ", "Archived"],
    ["complete_act", "Mark completed", "ਮੁਕੰਮਲ ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ ਕਰੋ", "Completed mark karo"],
    ["separate_note", "A separate activity is created for each selected class. Closing one class never closes the others.", "ਹਰ ਚੁਣੀ ਜਮਾਤ ਲਈ ਵੱਖਰੀ ਗਤੀਵਿਧੀ ਬਣਦੀ ਹੈ। ਇੱਕ ਜਮਾਤ ਬੰਦ ਕਰਨ ਨਾਲ ਬਾਕੀ ਬੰਦ ਨਹੀਂ ਹੁੰਦੀਆਂ।", "Har selected class ke liye alag activity banti hai. Ek class band karne se doosri band nahi hoti."],
    ["other_classes", "Other classes", "ਹੋਰ ਜਮਾਤਾਂ", "Doosri classes"],
    ["starts", "Starts", "ਸ਼ੁਰੂ", "Shuru"],
    ["delete", "Delete", "ਮਿਟਾਓ", "Delete"],
    ["deleted", "Deleted permanently.", "ਹਮੇਸ਼ਾ ਲਈ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ।", "Permanently delete ho gaya."],
    ["delete_title", "Delete permanently?", "ਹਮੇਸ਼ਾ ਲਈ ਮਿਟਾਉਣਾ ਹੈ?", "Permanently delete karna hai?"],
    ["del_forever", "This cannot be undone.", "ਇਹ ਵਾਪਸ ਨਹੀਂ ਹੋ ਸਕਦਾ।", "Ye undo nahi ho sakta."],
    ["delete_forever", "Delete forever", "ਹਮੇਸ਼ਾ ਲਈ ਮਿਟਾਓ", "Hamesha ke liye delete"],
    ["admin_pw", "Your admin password", "ਤੁਹਾਡਾ ਐਡਮਿਨ ਪਾਸਵਰਡ", "Aapka admin password"],
    ["del_warn_school", "Deletes this school with ALL its classes, teachers' access, students, activities, submissions, leaves, doubts, notices and files.", "ਇਹ ਸਕੂਲ ਅਤੇ ਇਸ ਦੀਆਂ ਸਾਰੀਆਂ ਜਮਾਤਾਂ, ਵਿਦਿਆਰਥੀ, ਗਤੀਵਿਧੀਆਂ, ਸਬਮਿਸ਼ਨ, ਛੁੱਟੀਆਂ, ਸਵਾਲ, ਨੋਟਿਸ ਅਤੇ ਫ਼ਾਈਲਾਂ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye school aur uski SAARI classes, students, activities, submissions, leaves, doubts, notices aur files delete kar dega."],
    ["del_warn_class", "Deletes this class with its students, activities, submissions, leaves, doubts, notices and files.", "ਇਹ ਜਮਾਤ ਅਤੇ ਇਸ ਦੇ ਵਿਦਿਆਰਥੀ, ਗਤੀਵਿਧੀਆਂ, ਸਬਮਿਸ਼ਨ, ਛੁੱਟੀਆਂ, ਸਵਾਲ, ਨੋਟਿਸ ਅਤੇ ਫ਼ਾਈਲਾਂ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye class aur uske students, activities, submissions, leaves, doubts, notices aur files delete kar dega."],
    ["del_warn_teacher", "Deletes this teacher account and the teacher's own support tickets. Students and activities stay.", "ਇਹ ਅਧਿਆਪਕ ਦਾ ਖਾਤਾ ਅਤੇ ਉਸ ਦੀਆਂ ਸਹਾਇਤਾ ਬੇਨਤੀਆਂ ਮਿਟਾ ਦੇਵੇਗਾ। ਵਿਦਿਆਰਥੀ ਅਤੇ ਗਤੀਵਿਧੀਆਂ ਰਹਿਣਗੀਆਂ।", "Ye teacher account aur uske support tickets delete karega. Students aur activities rahenge."],
    ["del_warn_student", "Deletes this student with leaves, submissions, doubts, photo and files.", "ਇਹ ਵਿਦਿਆਰਥੀ ਅਤੇ ਉਸ ਦੀਆਂ ਛੁੱਟੀਆਂ, ਸਬਮਿਸ਼ਨ, ਸਵਾਲ, ਫੋਟੋ ਅਤੇ ਫ਼ਾਈਲਾਂ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye student aur uski leaves, submissions, doubts, photo aur files delete karega."],
    ["del_warn_activity", "Deletes this activity with all submissions, doubts and files.", "ਇਹ ਗਤੀਵਿਧੀ ਅਤੇ ਇਸ ਦੀਆਂ ਸਾਰੀਆਂ ਸਬਮਿਸ਼ਨ, ਸਵਾਲ ਅਤੇ ਫ਼ਾਈਲਾਂ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye activity aur uski saari submissions, doubts aur files delete karega."],
    ["del_warn_submission", "Deletes this submission and its screenshot.", "ਇਹ ਸਬਮਿਸ਼ਨ ਅਤੇ ਇਸ ਦਾ ਸਕ੍ਰੀਨਸ਼ਾਟ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye submission aur uska screenshot delete karega."],
    ["del_warn_leave", "Deletes this leave application and its attachment.", "ਇਹ ਛੁੱਟੀ ਦੀ ਅਰਜ਼ੀ ਅਤੇ ਇਸ ਦਾ ਅਟੈਚਮੈਂਟ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye leave application aur uska attachment delete karega."],
    ["del_warn_doubt", "Deletes this doubt with all replies and screenshots.", "ਇਹ ਸਵਾਲ ਅਤੇ ਇਸ ਦੇ ਸਾਰੇ ਜਵਾਬ ਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye doubt aur uske saare replies aur screenshots delete karega."],
    ["del_warn_ticket", "Deletes this support ticket with all replies and screenshots.", "ਇਹ ਸਹਾਇਤਾ ਬੇਨਤੀ ਅਤੇ ਇਸ ਦੇ ਸਾਰੇ ਜਵਾਬ ਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye support ticket aur uske saare replies aur screenshots delete karega."],
    ["del_warn_notice", "Deletes this notice.", "ਇਹ ਨੋਟਿਸ ਮਿਟਾ ਦੇਵੇਗਾ।", "Ye notice delete karega."],
    ["notices", "Notices", "ਨੋਟਿਸ", "Notices"],
    ["new_notice", "New notice", "ਨਵਾਂ ਨੋਟਿਸ", "Naya notice"],
    ["notice_title", "Notice title", "ਨੋਟਿਸ ਦਾ ਸਿਰਲੇਖ", "Notice ka title"],
    ["notice_body", "Message", "ਸੁਨੇਹਾ", "Message"],
    ["notice_for", "Send to classes", "ਕਿਹੜੀਆਂ ਜਮਾਤਾਂ ਨੂੰ ਭੇਜਣਾ ਹੈ", "Kin classes ko bhejna hai"],
    ["notice_sent", "Notice sent.", "ਨੋਟਿਸ ਭੇਜ ਦਿੱਤਾ ਗਿਆ।", "Notice bhej diya."],
    ["no_notices", "No notices yet.", "ਹਾਲੇ ਕੋਈ ਨੋਟਿਸ ਨਹੀਂ।", "Abhi koi notice nahi."],
    ["pick_one_class", "Pick at least one class.", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਜਮਾਤ ਚੁਣੋ।", "Kam se kam ek class chuno."],
    ["monitor", "Live activity", "ਲਾਈਵ ਸਰਗਰਮੀ", "Live activity"],
    ["online_now", "Online now (5 min)", "ਹੁਣ ਆਨਲਾਈਨ (5 ਮਿੰਟ)", "Abhi online (5 min)"],
    ["active_24h", "Active in 24 hours", "24 ਘੰਟਿਆਂ ਵਿੱਚ ਸਰਗਰਮ", "24 ghante me active"],
    ["logins_day", "Logins (24h)", "ਲਾਗਇਨ (24 ਘੰਟੇ)", "Logins (24 ghante)"],
    ["logins_week", "Logins (7 days)", "ਲਾਗਇਨ (7 ਦਿਨ)", "Logins (7 din)"],
    ["students_n2", "Students", "ਵਿਦਿਆਰਥੀ", "Students"],
    ["teachers_n2", "Teachers", "ਅਧਿਆਪਕ", "Teachers"],
    ["of_total", "of", "ਵਿੱਚੋਂ", "me se"],
    ["who_online", "Who is online", "ਕੌਣ ਆਨਲਾਈਨ ਹੈ", "Kaun online hai"],
    ["recent_logins", "Recent logins", "ਹਾਲੀਆ ਲਾਗਇਨ", "Haal ke logins"],
    ["nobody", "Nobody online right now.", "ਇਸ ਵੇਲੇ ਕੋਈ ਆਨਲਾਈਨ ਨਹੀਂ।", "Abhi koi online nahi."],
    ["refresh", "Refresh", "ਤਾਜ਼ਾ ਕਰੋ", "Refresh"],
    ["auto_refresh", "Updates every 30 seconds", "ਹਰ 30 ਸਕਿੰਟ ਬਾਅਦ ਅੱਪਡੇਟ ਹੁੰਦਾ ਹੈ", "Har 30 second me update hota hai"],
    ["backup_reset", "Backup & restart", "ਬੈਕਅੱਪ ਅਤੇ ਰੀਸਟਾਰਟ", "Backup aur restart"],
    ["backup_h", "Download a backup", "ਬੈਕਅੱਪ ਡਾਊਨਲੋਡ ਕਰੋ", "Backup download karo"],
    ["backup_p", "One ZIP with a CSV file for every table (no passwords). Do this before any big delete or restart.", "ਇੱਕ ZIP ਜਿਸ ਵਿੱਚ ਹਰ ਟੇਬਲ ਦੀ CSV ਫ਼ਾਈਲ ਹੈ (ਪਾਸਵਰਡ ਨਹੀਂ)। ਕਿਸੇ ਵੱਡੇ ਡਿਲੀਟ ਜਾਂ ਰੀਸਟਾਰਟ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਕਰੋ।", "Ek ZIP jisme har table ki CSV file hogi (passwords nahi). Bade delete ya restart se pehle ye karo."],
    ["backup_btn", "Download backup ZIP", "ਬੈਕਅੱਪ ZIP ਡਾਊਨਲੋਡ ਕਰੋ", "Backup ZIP download karo"],
    ["backup_done", "Backup downloaded.", "ਬੈਕਅੱਪ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ।", "Backup download ho gaya."],
    ["reset_h", "Full restart of the website", "ਵੈੱਬਸਾਈਟ ਦਾ ਪੂਰਾ ਰੀਸਟਾਰਟ", "Website ka full restart"],
    ["reset_p", "Deletes EVERYTHING: all schools, classes, teachers, students, activities, leaves, doubts, tickets, notices, photos and files, and also this admin account. Afterwards the first-time setup (with the setup key) starts again.", "ਸਭ ਕੁਝ ਮਿਟਾ ਦਿੰਦਾ ਹੈ: ਸਾਰੇ ਸਕੂਲ, ਜਮਾਤਾਂ, ਅਧਿਆਪਕ, ਵਿਦਿਆਰਥੀ, ਗਤੀਵਿਧੀਆਂ, ਛੁੱਟੀਆਂ, ਸਵਾਲ, ਬੇਨਤੀਆਂ, ਨੋਟਿਸ, ਫੋਟੋਆਂ, ਫ਼ਾਈਲਾਂ ਅਤੇ ਇਹ ਐਡਮਿਨ ਖਾਤਾ ਵੀ। ਇਸ ਤੋਂ ਬਾਅਦ ਪਹਿਲੀ ਵਾਰ ਦਾ ਸੈੱਟਅੱਪ (ਸੈੱਟਅੱਪ ਕੁੰਜੀ ਨਾਲ) ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਹੋਵੇਗਾ।", "SAB KUCH delete kar deta hai: saare schools, classes, teachers, students, activities, leaves, doubts, tickets, notices, photos, files aur ye admin account bhi. Uske baad first-time setup (setup key ke saath) dobara shuru hoga."],
    ["setup_key", "Setup key", "ਸੈੱਟਅੱਪ ਕੁੰਜੀ", "Setup key"],
    ["type_reset", "Type RESET to confirm", "ਪੁਸ਼ਟੀ ਲਈ RESET ਲਿਖੋ", "Confirm karne ke liye RESET likho"],
    ["reset_btn", "Delete everything and restart", "ਸਭ ਮਿਟਾਓ ਅਤੇ ਰੀਸਟਾਰਟ ਕਰੋ", "Sab delete karo aur restart karo"],
    ["reset_ok", "Website reset. Setup will start again.", "ਵੈੱਬਸਾਈਟ ਰੀਸੈੱਟ ਹੋ ਗਈ। ਸੈੱਟਅੱਪ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਹੋਵੇਗਾ।", "Website reset ho gayi. Setup dobara shuru hoga."],
    ["export_csv", "Export CSV", "CSV ਐਕਸਪੋਰਟ", "CSV export"],
    ["roll_hint", "Whole number from 1 to 999", "ਰੋਲ ਨੰਬਰ 1 ਤੋਂ 999 ਤੱਕ ਹੋਵੇ", "1 se 999 ke beech ka number"],
    ["backup_warn", "The CSV ZIP has data only. Photos, leave attachments, reference files and screenshots are NOT inside it. Download the files backup too. A full restart deletes both data and files.", "CSV ZIP ਵਿੱਚ ਸਿਰਫ਼ ਡਾਟਾ ਹੈ। ਫੋਟੋਆਂ, ਛੁੱਟੀ ਦੇ ਅਟੈਚਮੈਂਟ, ਰੈਫ਼ਰੈਂਸ ਫ਼ਾਈਲਾਂ ਅਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਇਸ ਵਿੱਚ ਨਹੀਂ ਹਨ। ਫ਼ਾਈਲਾਂ ਦਾ ਬੈਕਅੱਪ ਵੀ ਡਾਊਨਲੋਡ ਕਰੋ। ਪੂਰਾ ਰੀਸਟਾਰਟ ਡਾਟਾ ਅਤੇ ਫ਼ਾਈਲਾਂ ਦੋਵੇਂ ਮਿਟਾ ਦਿੰਦਾ ਹੈ।", "CSV ZIP me sirf data hota hai. Photos, leave attachments, reference files aur screenshots usme NAHI hote. Files backup bhi download karo. Full restart data aur files dono delete kar deta hai."],
    ["backup_files_btn", "Download files backup (photos & attachments)", "ਫ਼ਾਈਲਾਂ ਦਾ ਬੈਕਅੱਪ ਡਾਊਨਲੋਡ ਕਰੋ (ਫੋਟੋਆਂ ਅਤੇ ਅਟੈਚਮੈਂਟ)", "Files backup download karo (photos aur attachments)"],
    ["files_done", "Files backup downloaded.", "ਫ਼ਾਈਲਾਂ ਦਾ ਬੈਕਅੱਪ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ।", "Files backup download ho gaya."],
    ["no_restore", "There is no one-click restore in this portal yet. Keep these backups safe; restoring means re-importing the CSV data and re-uploading files by hand.", "ਇਸ ਪੋਰਟਲ ਵਿੱਚ ਹਾਲੇ ਇੱਕ-ਕਲਿੱਕ ਰੀਸਟੋਰ ਨਹੀਂ ਹੈ। ਇਹ ਬੈਕਅੱਪ ਸੰਭਾਲ ਕੇ ਰੱਖੋ; ਰੀਸਟੋਰ ਲਈ CSV ਡਾਟਾ ਮੁੜ ਇੰਪੋਰਟ ਕਰਨਾ ਅਤੇ ਫ਼ਾਈਲਾਂ ਹੱਥੀਂ ਅੱਪਲੋਡ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ।", "Is portal me abhi one-click restore nahi hai. Ye backups sambhal kar rakho; restore ke liye CSV data dobara import aur files haath se upload karni padengi."],
    ["search_nr", "Search name or roll number", "ਨਾਮ ਜਾਂ ਰੋਲ ਨੰਬਰ ਖੋਜੋ", "Naam ya roll number search karo"],
    ["login_hint", "New or reset account? Tick \"first time login\" above and use your e-Punjab ID and date of birth. The default password alone does not work.", "ਨਵਾਂ ਜਾਂ ਰੀਸੈੱਟ ਖਾਤਾ? ਉੱਪਰ \"ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ\" ਚੁਣੋ ਅਤੇ ਆਪਣੀ ਈ-ਪੰਜਾਬ ਆਈਡੀ ਤੇ ਜਨਮ ਮਿਤੀ ਵਰਤੋ। ਸਿਰਫ਼ ਡਿਫਾਲਟ ਪਾਸਵਰਡ ਨਹੀਂ ਚੱਲਦਾ।", "Naya ya reset account? Upar \"first time login\" tick karo aur e-Punjab ID aur date of birth use karo. Sirf default password nahi chalta."],
    ["err_invalid", "Wrong details. Please check and try again.", "ਗਲਤ ਜਾਣਕਾਰੀ। ਕਿਰਪਾ ਕਰਕੇ ਜਾਂਚ ਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Galat details. Check karke dobara try karo."],
    ["err_rate", "Too many attempts. Please wait a few minutes and try again.", "ਬਹੁਤ ਵਾਰ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ। ਕੁਝ ਮਿੰਟ ਉਡੀਕ ਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Bahut baar try kiya. Kuch minute ruk kar dobara try karo."],
    ["err_bad_pw", "Your admin password is wrong.", "ਤੁਹਾਡਾ ਐਡਮਿਨ ਪਾਸਵਰਡ ਗਲਤ ਹੈ।", "Aapka admin password galat hai."],
    ["err_forbidden", "You are not allowed to do this.", "ਤੁਹਾਨੂੰ ਇਹ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ।", "Aapko ye karne ki permission nahi hai."],
    ["err_notfound", "Not found.", "ਨਹੀਂ ਮਿਲਿਆ।", "Nahi mila."],
    ["err_mustchange", "Please change your password first.", "ਪਹਿਲਾਂ ਆਪਣਾ ਪਾਸਵਰਡ ਬਦਲੋ।", "Pehle apna password badlo."],
    ["err_server", "Something went wrong. Please try again.", "ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Kuch galat ho gaya. Dobara try karo."],
    ["err_school_off", "Your school is not active. Please contact the admin.", "ਤੁਹਾਡਾ ਸਕੂਲ ਚਾਲੂ ਨਹੀਂ ਹੈ। ਐਡਮਿਨ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।", "Aapka school active nahi hai. Admin se baat karo."],
    ["err_network", "Network error. Please check your internet.", "ਨੈੱਟਵਰਕ ਗਲਤੀ। ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਜਾਂਚੋ।", "Network error. Internet check karo."],
    ["file_type_bad", "This file type is not allowed.", "ਇਸ ਕਿਸਮ ਦੀ ਫ਼ਾਈਲ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ।", "Is type ki file allowed nahi hai."],
    ["file_big", "File is too large (max {n} MB).", "ਫ਼ਾਈਲ ਬਹੁਤ ਵੱਡੀ ਹੈ (ਵੱਧ ਤੋਂ ਵੱਧ {n} MB)।", "File bahut badi hai (max {n} MB)."],
    ["more_actions", "More actions", "ਹੋਰ ਕਾਰਵਾਈਆਂ", "Aur options"],
    ["act_status", "Status", "ਸਥਿਤੀ", "Status"],
    ["mk_in_progress", "Mark in progress", "ਪ੍ਰਗਤੀ 'ਤੇ ਨਿਸ਼ਾਨ ਲਾਓ", "In progress karo"],
    ["contact_title", "Contact & shared files", "ਸੰਪਰਕ ਅਤੇ ਸਾਂਝੀਆਂ ਫ਼ਾਈਲਾਂ", "Contact aur shared files"],
    ["scan_qr", "Scan the QR (or tap it), read the files, then email.", "QR ਸਕੈਨ ਕਰੋ (ਜਾਂ ਟੈਪ ਕਰੋ), ਫ਼ਾਈਲਾਂ ਪੜ੍ਹੋ, ਫਿਰ ਈਮੇਲ ਕਰੋ।", "QR scan karo (ya tap karo), files padho, phir email karo."],
    ["created_by", "Created by", "ਬਣਾਉਣ ਵਾਲਾ", "Created by"],
    ["email_lbl", "Email", "ਈਮੇਲ", "Email"],
    ["open_files", "Open shared files", "ਸਾਂਝੀਆਂ ਫ਼ਾਈਲਾਂ ਖੋਲ੍ਹੋ", "Shared files kholo"],
];
const DICT = { en: {}, pa: {}, hi: {}, hd: {} };
for (const [k, en, pa, hi] of ROWS) {
    DICT.en[k] = en;
    if (pa)
        DICT.pa[k] = pa;
    DICT.hi[k] = hi;
}
DICT.hd = { ...DICT.hi };
const HD_ROWS = { "notif_title": "सूचनाएँ", "notif_none": "अभी कोई सूचना नहीं।", "notif_all_read": "सभी पढ़ी हुई करें", "n_activity": "नई गतिविधि", "n_reminder": "याद दिलाना: अपना स्क्रीनशॉट जमा करें", "n_notice": "नया नोटिस", "n_doubt": "नया संदेह", "n_leave": "नया छुट्टी आवेदन", "allow_notif": "सूचनाओं की अनुमति दें", "notif_blocked": "आपकी ब्राउज़र सेटिंग में सूचनाएँ बंद हैं। अलर्ट पाने के लिए इस साइट के लिए अनुमति दें।", "welcome_title": "थिंकडेस्क में आपका स्वागत है!", "welcome_sub": "आवाज़ और एनिमेशन के साथ एक छोटा ट्यूटोरियल देखें।", "watch_tut": "ट्यूटोरियल देखें", "tut_title": "ट्यूटोरियल", "tut_next": "आगे ›", "tut_prev": "‹ पीछे", "tut_play": "चलाएँ", "tut_pause": "रोकें", "tut_voice_on": "🔊 आवाज़ चालू", "tut_voice_off": "🔇 आवाज़ बंद", "tut_done": "समाप्त", "tut_step": "चरण {a} / {b}", "tut_close": "बंद करें", "submitted_of": "{b} में से {a} विद्यार्थियों ने जमा किया", "late_n": "{n} देर से", "notify_pending_n": "जमा न करने वाले {n} विद्यार्थियों को सूचित करें", "show_pending": "जमा न करने वाले विद्यार्थी दिखाएँ", "hide_pending": "सूची छिपाएँ", "notified_n": "{n} विद्यार्थियों को सूचना भेज दी गई।", "view_subs": "स्क्रीनशॉट देखें", "all_done": "सभी ने जमा कर दिया। 🎉", "refresh": "रीफ़्रेश", "bar_acts": "स्थिति के अनुसार गतिविधियाँ", "bar_subs": "स्क्रीनशॉट: समय पर बनाम देर से", "bar_leaves": "छुट्टियाँ: अभी, आने वाली, बीती", "bar_doubts": "संदेह", "bar_photos": "विद्यार्थी फ़ोटो", "bar_tickets": "स्थिति के अनुसार सहायता अनुरोध", "on_time": "समय पर", "l_now": "अभी", "l_up": "आने वाली", "l_past": "बीती", "p_yes": "फ़ोटो सहित", "p_no": "फ़ोटो नहीं", "app": "स्कूल गतिविधि और छुट्टी पोर्टल", "student": "विद्यार्थी", "teacher": "शिक्षक", "admin": "एडमिन", "login": "लॉगिन", "logout": "लॉगआउट", "roll": "रोल नंबर", "password": "पासवर्ड", "epid": "ई-पंजाब आईडी", "dob": "जन्म तिथि", "first_time": "क्या यह मेरा पहली बार लॉगिन है?", "first_help": "ई-पंजाब आईडी और जन्म तिथि भी भरें।", "name": "विद्यार्थी का नाम", "father": "पिता का नाम", "class": "कक्षा", "section": "सेक्शन", "mobile": "मोबाइल नंबर", "photo": "फ़ोटो", "save": "सहेजें", "cancel": "रद्द करें", "submit": "जमा करें", "close_btn": "बंद करें", "retry": "दोबारा कोशिश करें", "activities": "गतिविधियाँ", "leave": "छुट्टी", "profile": "प्रोफ़ाइल", "no_activities": "अभी कोई गतिविधि नहीं।", "subject": "विषय", "start": "छुट्टी शुरू होने की तिथि", "end": "छुट्टी समाप्त होने की तिथि", "reason": "छुट्टी का कारण", "attachment": "सहायक दस्तावेज़ / चित्र", "optional": "वैकल्पिक", "file_rules": "JPG, PNG, WEBP या PDF, अधिकतम 10 MB", "img_rules": "JPG, PNG या WEBP चित्र, अधिकतम 10 MB", "deadline": "अंतिम तिथि", "posted": "प्रकाशित", "instructions": "निर्देश", "description": "विवरण", "reference": "संदर्भ फ़ाइल", "submitted": "जमा किया", "pending": "जमा नहीं किया", "late": "देर से", "closed": "बंद", "upload_shot": "स्क्रीनशॉट अपलोड करें", "resubmit": "दोबारा जमा करें (पुराना बदल जाएगा)", "choose_file": "फ़ाइल चुनें", "uploading": "अपलोड हो रहा है", "done_shot": "स्क्रीनशॉट सफलतापूर्वक जमा हो गया।", "done_leave": "छुट्टी का आवेदन जमा हो गया।", "app_id": "आवेदन आईडी", "my_leaves": "मेरे आवेदन", "no_leaves": "कोई छुट्टी आवेदन नहीं।", "auto_info": "आपका विवरण (अपने आप भरा हुआ)", "old_pw": "वर्तमान पासवर्ड", "new_pw": "नया पासवर्ड (कम से कम 8)", "confirm_pw": "नया पासवर्ड दोबारा लिखें", "change_pw": "पासवर्ड बदलें", "must_change": "आगे बढ़ने से पहले कृपया नया पासवर्ड बनाएँ।", "pw_mismatch": "पासवर्ड मेल नहीं खाते।", "pw_done": "पासवर्ड बदल दिया गया।", "storage_note": "तेज़ लॉगिन के लिए हम इस ब्राउज़र में आपका रोल नंबर याद रखते हैं। ब्राउज़र डेटा साफ़ करने या दूसरे उपकरण पर इसे दोबारा भरें।", "update_details": "सहेजा हुआ विवरण अपडेट करें", "updated": "विवरण अपडेट हो गया।", "language": "भाषा", "dashboard": "डैशबोर्ड", "leaves": "छुट्टी आवेदन", "submissions": "स्क्रीनशॉट", "students": "विद्यार्थी", "staff": "स्टाफ़", "tot_students": "कुल विद्यार्थी", "tot_leaves": "छुट्टी आवेदन", "tot_acts": "गतिविधियाँ", "tot_subs": "स्क्रीनशॉट जमा", "new_act": "नई गतिविधि", "edit": "संपादित करें", "title": "शीर्षक", "publish": "प्रकाशित करें", "allow_resub": "विद्यार्थियों को दोबारा जमा करने दें", "close_act": "बंद करें", "reopen": "फिर से खोलें", "archive": "संग्रहीत करें", "show_archived": "संग्रहीत दिखाएँ", "confirm_close": "यह गतिविधि बंद करें? विद्यार्थी जमा नहीं कर पाएँगे।", "confirm_archive": "यह गतिविधि संग्रहीत करें? यह विद्यार्थियों से छिप जाएगी।", "search": "नाम, रोल या ई-पंजाब आईडी खोजें", "from": "आरंभ तिथि", "to": "अंतिम तिथि", "apply": "लागू करें", "view": "देखें", "download": "डाउनलोड", "download_zip": "सब डाउनलोड करें (ZIP)", "all_acts": "सभी गतिविधियाँ", "submitted_on": "जमा करने की तिथि", "nothing": "कुछ नहीं मिला।", "add_student": "विद्यार्थी जोड़ें", "bulk": "थोक अपलोड (CSV)", "default_pw_note": "नए या रीसेट किए विद्यार्थी: लॉगिन पेज पर “पहली बार लॉगिन” पर टिक करें, रोल नंबर, ई-पंजाब आईडी और जन्म तिथि भरें, फिर नया पासवर्ड चुनें।", "reset_pw": "पासवर्ड रीसेट करें", "confirm_reset": "इस विद्यार्थी का पासवर्ड रीसेट करें? फिर विद्यार्थी को “पहली बार लॉगिन” (रोल नंबर, ई-पंजाब आईडी, जन्म तिथि) से नया पासवर्ड बनाना होगा।", "active": "सक्रिय", "inactive": "निष्क्रिय", "username": "यूज़रनेम", "role": "भूमिका", "add_staff": "शिक्षक / एडमिन जोड़ें", "saved": "सहेजा गया।", "loading": "लोड हो रहा है…", "school": "स्कूल", "schools": "स्कूल", "classes": "कक्षाएँ", "schools_classes": "स्कूल और कक्षाएँ", "select_school": "स्कूल चुनें", "select_class": "कक्षा चुनें", "all_schools": "सभी स्कूल", "all_classes": "सभी कक्षाएँ", "class_name": "कक्षा (उदाहरण: 11वीं)", "section_name": "सेक्शन (उदाहरण: Q)", "school_name": "स्कूल का नाम", "add_school": "स्कूल जोड़ें", "add_class": "कक्षा जोड़ें", "rename": "नाम बदलें", "students_n": "विद्यार्थी", "teachers_n": "शिक्षक", "assign_classes": "वे कक्षाएँ जिन तक यह शिक्षक पहुँच सकता है", "edit_access": "पहुँच बदलें", "no_class_access": "अभी आपको कोई कक्षा नहीं दी गई है। कृपया एडमिन से कहें।", "pick_class": "कृपया एक कक्षा चुनें।", "today": "आज", "apps_on": "आवेदन, तिथि:", "no_leaves_day": "इस तिथि पर कोई छुट्टी आवेदन नहीं।", "send_to": "इन कक्षाओं को भेजें", "tot_schools": "स्कूल", "tot_classes": "कक्षाएँ", "pick_one_class": "कम से कम एक कक्षा चुनें।", "locked": "अन्य कक्षाएँ भी शामिल (केवल देखने के लिए)", "no_classes_yet": "अभी कोई कक्षा नहीं।", "gender": "लिंग", "g_male": "पुरुष", "g_female": "महिला", "g_other": "अन्य", "g_pns": "बताना नहीं चाहते", "g_unset": "तय नहीं", "pick_gender": "लिंग चुनें", "all_genders": "सभी", "all_sections": "सभी सेक्शन", "reset_filters": "फ़िल्टर हटाएँ", "tot_teachers": "शिक्षक", "boys": "छात्र", "girls": "छात्राएँ", "others": "अन्य / तय नहीं", "open_tk": "खुले अनुरोध", "help": "सहायता", "tickets": "सहायता अनुरोध", "new_req": "नया अनुरोध", "category": "श्रेणी", "c_question": "प्रश्न", "c_technical": "तकनीकी समस्या", "c_complaint": "शिकायत", "c_request": "अनुरोध", "c_other": "अन्य", "s_open": "खुला", "s_in_progress": "प्रगति में", "s_resolved": "हल हुआ", "s_closed": "बंद", "all_status": "सभी स्थितियाँ", "all_roles": "सभी उपयोगकर्ता", "reply": "उत्तर", "send": "भेजें", "no_tickets": "अभी कोई अनुरोध नहीं।", "my_classes_nav": "मेरी कक्षाएँ", "page": "पृष्ठ", "prev": "पिछला", "next": "अगला", "edit_staff": "विवरण संपादित करें", "staff_name": "पूरा नाम", "created": "बनाया गया", "link_hint": "सुझाव: वेब लिंक (https://…) अपने आप क्लिक करने योग्य हो जाते हैं।", "shots": "स्क्रीनशॉट", "shots_hint": "JPG, PNG या WEBP · अधिकतम {n} चित्र · प्रत्येक 5 MB", "max_shots": "आप अधिकतम {n} स्क्रीनशॉट जोड़ सकते हैं।", "i_add": "जोड़ें", "open_image": "पूरा चित्र खोलें", "d_open": "खुला", "d_answered": "उत्तर दिया गया", "d_resolved": "हल हुआ", "mark_open": "फिर से खोलें", "mark_answered": "उत्तर दिया चिह्नित करें", "mark_resolved": "हल हुआ चिह्नित करें", "my_doubts": "मेरे संदेह", "ask_doubt": "संदेह पूछें", "no_doubts": "अभी कोई प्रश्न नहीं।", "doubt_sent": "आपका प्रश्न शिक्षक को भेज दिया गया।", "your_question": "आपका प्रश्न", "st_label": "स्थिति", "doubts": "संदेह", "i_preview": "पूर्वावलोकन (अभी सहेजा नहीं गया)", "remove_photo": "फ़ोटो हटाएँ", "csv_empty": "फ़ाइल में कोई पंक्ति नहीं है।", "csv_need_epid": "फ़ाइल में e_punjab_id कॉलम होना चाहिए।", "csv_max": "प्रति फ़ाइल अधिकतम 200 पंक्तियाँ।", "csv_help": "कॉलम (मौजूदा विद्यार्थियों के लिए केवल e_punjab_id ज़रूरी है; खाली खाने सहेजा डेटा कभी नहीं बदलते):", "i_template": "टेम्पलेट", "rows_ready": "पंक्तियाँ तैयार।", "check_file": "फ़ाइल जाँचें (पूर्वावलोकन)", "recent_imports": "हाल के इम्पोर्ट", "i_undo": "इम्पोर्ट वापस लें", "i_undone": "वापस लिया गया", "confirm_undo": "यह इम्पोर्ट वापस लें? अपडेट हुए विद्यार्थी पहले जैसे हो जाएँगे और नए जोड़े विद्यार्थी निष्क्रिय हो जाएँगे।", "grp_new": "नए विद्यार्थी", "grp_existing": "मौजूदा विद्यार्थी", "grp_review": "आपकी समीक्षा चाहिए", "grp_error": "त्रुटियाँ", "csv_rules": "मिलान: सटीक ई-पंजाब आईडी पर पहले भरोसा किया जाता है। मिलते-जुलते विद्यार्थी (स्कोर {h}%+ अपडेट सुझाया, {r}–{h}% हाथ से जाँच) अपने आप कभी नहीं मिलाए जाते।", "confidence": "मिलान", "existing_is": "मौजूदा रिकॉर्ड", "act_update": "वही विद्यार्थी – अपडेट करें", "act_create": "अलग विद्यार्थी – नया जोड़ें", "act_skip": "छोड़ें", "confirm_import": "इम्पोर्ट की पुष्टि करें", "i_back": "वापस", "import_done": "इम्पोर्ट पूरा हुआ", "i_total": "कुल", "i_added": "जोड़े गए", "i_updated": "अपडेट हुए", "i_skipped": "छोड़े गए", "i_failed": "असफल", "dups_prevented": "रोके गए डुप्लिकेट", "error_report": "त्रुटि रिपोर्ट डाउनलोड करें", "first_nopw": "पहले लॉगिन के लिए पासवर्ड नहीं चाहिए। हम आपकी ई-पंजाब आईडी और जन्म तिथि जाँचेंगे, फिर आप नया पासवर्ड बनाएँगे।", "start_date": "आरंभ तिथि (वैकल्पिक)", "save_draft": "ड्राफ़्ट के रूप में सहेजें", "st_draft": "ड्राफ़्ट", "st_published": "सक्रिय", "st_completed": "पूर्ण", "st_closed": "बंद", "st_archived": "संग्रहीत", "complete_act": "पूर्ण चिह्नित करें", "separate_note": "चुनी गई हर कक्षा के लिए अलग गतिविधि बनती है। एक कक्षा बंद करने से बाकी कभी बंद नहीं होतीं।", "other_classes": "अन्य कक्षाएँ", "starts": "आरंभ", "delete": "हटाएँ", "deleted": "हमेशा के लिए हटा दिया गया।", "delete_title": "हमेशा के लिए हटाएँ?", "del_forever": "यह वापस नहीं हो सकता।", "delete_forever": "हमेशा के लिए हटाएँ", "admin_pw": "आपका एडमिन पासवर्ड", "del_warn_school": "इस स्कूल को उसकी सभी कक्षाओं, शिक्षकों की पहुँच, विद्यार्थियों, गतिविधियों, जमा, छुट्टियों, संदेहों, नोटिसों और फ़ाइलों सहित हटा देगा।", "del_warn_class": "इस कक्षा को उसके विद्यार्थियों, गतिविधियों, जमा, छुट्टियों, संदेहों, नोटिसों और फ़ाइलों सहित हटा देगा।", "del_warn_teacher": "इस शिक्षक का खाता और शिक्षक के अपने सहायता अनुरोध हटा देगा। विद्यार्थी और गतिविधियाँ बनी रहेंगी।", "del_warn_student": "इस विद्यार्थी को उसकी छुट्टियों, जमा, संदेहों, फ़ोटो और फ़ाइलों सहित हटा देगा।", "del_warn_activity": "इस गतिविधि को सभी जमा, संदेहों और फ़ाइलों सहित हटा देगा।", "del_warn_submission": "यह जमा और उसका स्क्रीनशॉट हटा देगा।", "del_warn_leave": "यह छुट्टी आवेदन और उसका अटैचमेंट हटा देगा।", "del_warn_doubt": "यह संदेह सभी उत्तरों और स्क्रीनशॉट सहित हटा देगा।", "del_warn_ticket": "यह सहायता अनुरोध सभी उत्तरों और स्क्रीनशॉट सहित हटा देगा।", "del_warn_notice": "यह नोटिस हटा देगा।", "notices": "नोटिस", "new_notice": "नया नोटिस", "notice_title": "नोटिस का शीर्षक", "notice_body": "संदेश", "notice_for": "इन कक्षाओं को भेजें", "notice_sent": "नोटिस भेज दिया गया।", "no_notices": "अभी कोई नोटिस नहीं।", "monitor": "लाइव गतिविधि", "online_now": "अभी ऑनलाइन (5 मिनट)", "active_24h": "24 घंटों में सक्रिय", "logins_day": "लॉगिन (24 घंटे)", "logins_week": "लॉगिन (7 दिन)", "students_n2": "विद्यार्थी", "teachers_n2": "शिक्षक", "of_total": "में से", "who_online": "कौन ऑनलाइन है", "recent_logins": "हाल के लॉगिन", "nobody": "अभी कोई ऑनलाइन नहीं।", "auto_refresh": "हर 30 सेकंड में अपडेट होता है", "backup_reset": "बैकअप और रीस्टार्ट", "backup_h": "बैकअप डाउनलोड करें", "backup_p": "हर तालिका की एक CSV फ़ाइल वाली एक ZIP (पासवर्ड नहीं)। किसी भी बड़े डिलीट या रीस्टार्ट से पहले यह करें।", "backup_btn": "बैकअप ZIP डाउनलोड करें", "backup_done": "बैकअप डाउनलोड हो गया।", "reset_h": "वेबसाइट का पूरा रीस्टार्ट", "reset_p": "सब कुछ हटा देता है: सभी स्कूल, कक्षाएँ, शिक्षक, विद्यार्थी, गतिविधियाँ, छुट्टियाँ, संदेह, अनुरोध, नोटिस, फ़ोटो और फ़ाइलें, और यह एडमिन खाता भी। उसके बाद सेटअप कुंजी के साथ पहला सेटअप फिर शुरू होगा।", "setup_key": "सेटअप कुंजी", "type_reset": "पुष्टि के लिए RESET लिखें", "reset_btn": "सब हटाएँ और रीस्टार्ट करें", "reset_ok": "वेबसाइट रीसेट हो गई। सेटअप फिर शुरू होगा।", "export_csv": "CSV निर्यात करें", "roll_hint": "1 से 999 तक पूर्ण संख्या", "backup_warn": "CSV ZIP में केवल डेटा है। फ़ोटो, छुट्टी के अटैचमेंट, संदर्भ फ़ाइलें और स्क्रीनशॉट इसमें नहीं हैं। फ़ाइलों का बैकअप भी डाउनलोड करें। पूरा रीस्टार्ट डेटा और फ़ाइलें दोनों हटा देता है।", "backup_files_btn": "फ़ाइलों का बैकअप डाउनलोड करें (फ़ोटो और अटैचमेंट)", "files_done": "फ़ाइलों का बैकअप डाउनलोड हो गया।", "no_restore": "इस पोर्टल में अभी एक-क्लिक रीस्टोर नहीं है। ये बैकअप सुरक्षित रखें; रीस्टोर का मतलब CSV डेटा फिर इम्पोर्ट करना और फ़ाइलें हाथ से अपलोड करना है।", "search_nr": "नाम या रोल नंबर खोजें", "login_hint": "नया या रीसेट खाता? ऊपर “पहली बार लॉगिन” पर टिक करें और अपनी ई-पंजाब आईडी व जन्म तिथि इस्तेमाल करें। केवल डिफ़ॉल्ट पासवर्ड काम नहीं करता।", "err_invalid": "गलत विवरण। कृपया जाँचकर फिर कोशिश करें।", "err_rate": "बहुत ज़्यादा कोशिशें। कृपया कुछ मिनट रुककर फिर कोशिश करें।", "err_bad_pw": "आपका एडमिन पासवर्ड गलत है।", "err_forbidden": "आपको यह करने की अनुमति नहीं है।", "err_notfound": "नहीं मिला।", "err_mustchange": "कृपया पहले अपना पासवर्ड बदलें।", "err_server": "कुछ गड़बड़ हो गई। कृपया फिर कोशिश करें।", "err_school_off": "आपका स्कूल सक्रिय नहीं है। कृपया एडमिन से संपर्क करें।", "err_network": "नेटवर्क त्रुटि। कृपया अपना इंटरनेट जाँचें।", "file_type_bad": "इस प्रकार की फ़ाइल की अनुमति नहीं है।", "file_big": "फ़ाइल बहुत बड़ी है (अधिकतम {n} MB)।", "more_actions": "और विकल्प", "act_status": "स्थिति", "mk_in_progress": "प्रगति में चिह्नित करें", "contact_title": "संपर्क और साझा फ़ाइलें", "scan_qr": "QR स्कैन करें (या उस पर टैप करें), फ़ाइलें पढ़ें, फिर ईमेल करें।", "created_by": "निर्माता", "email_lbl": "ईमेल", "open_files": "साझा फ़ाइलें खोलें" };
Object.assign(DICT.hd, HD_ROWS);
const ROWS11 = [
    ["tut_skip", "Skip", "ਛੱਡੋ", "Skip", "छोड़ें"],
    ["allow_btn", "Allow", "ਇਜਾਜ਼ਤ", "Allow", "अनुमति दें"],
    ["notif_how", "Notifications are blocked. Open your browser's site settings and allow Notifications for this site.", "ਸੂਚਨਾਵਾਂ ਬੰਦ ਹਨ। ਬ੍ਰਾਊਜ਼ਰ ਦੀਆਂ ਸਾਈਟ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਇਸ ਸਾਈਟ ਲਈ ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਕਰੋ।", "Notifications band hain. Browser ki site settings mein is site ke liye Notifications allow karo.", "सूचनाएँ बंद हैं। ब्राउज़र की साइट सेटिंग में इस साइट के लिए सूचनाएँ चालू करें।"],
    ["n_class", "Class added", "ਨਵੀਂ ਕਲਾਸ", "Nayi class", "नई कक्षा"],
    ["n_ticket", "New request", "ਨਵੀਂ ਬੇਨਤੀ", "Nayi request", "नया अनुरोध"],
    ["n_legal", "Policy update", "ਨੀਤੀ ਅੱਪਡੇਟ", "Policy update", "नीति अद्यतन"],
    ["school_admin", "School Admin", "ਸਕੂਲ ਐਡਮਿਨ", "School Admin", "स्कूल एडमिन"],
    ["policies", "Privacy & Terms", "ਪ੍ਰਾਈਵੇਸੀ ਅਤੇ ਸ਼ਰਤਾਂ", "Privacy aur Terms", "गोपनीयता और शर्तें"],
    ["pol_add", "Add / update document", "ਦਸਤਾਵੇਜ਼ ਜੋੜੋ / ਬਦਲੋ", "Document jodo / badlo", "दस्तावेज़ जोड़ें / बदलें"],
    ["pol_intro", "Write the Terms and the Privacy Policy here. Students and teachers must accept them after login. You can give one document to all classes or a different one to a class.", "ਇੱਥੇ ਸ਼ਰਤਾਂ ਅਤੇ ਪ੍ਰਾਈਵੇਸੀ ਨੀਤੀ ਲਿਖੋ। ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਅਧਿਆਪਕਾਂ ਨੂੰ ਲਾਗਇਨ ਤੋਂ ਬਾਅਦ ਇਹਨਾਂ ਨੂੰ ਮੰਨਣਾ ਪਵੇਗਾ। ਸਾਰੀਆਂ ਕਲਾਸਾਂ ਨੂੰ ਇੱਕ ਹੀ ਦਸਤਾਵੇਜ਼ ਜਾਂ ਕਿਸੇ ਕਲਾਸ ਨੂੰ ਵੱਖਰਾ ਦੇ ਸਕਦੇ ਹੋ।", "Yahan Terms aur Privacy Policy likho. Students aur teachers ko login ke baad inhe accept karna hoga. Sabhi classes ko ek document do ya kisi class ko alag.", "यहाँ शर्तें और गोपनीयता नीति लिखें। विद्यार्थियों और शिक्षकों को लॉगिन के बाद इन्हें मानना होगा। सभी कक्षाओं को एक दस्तावेज़ दें या किसी कक्षा को अलग।"],
    ["pol_audience", "For whom?", "ਕਿਸ ਲਈ?", "Kiske liye?", "किसके लिए?"],
    ["aud_student", "Students", "ਵਿਦਿਆਰਥੀ", "Students", "विद्यार्थी"],
    ["aud_teacher", "Teachers (and School Admins)", "ਅਧਿਆਪਕ (ਅਤੇ ਸਕੂਲ ਐਡਮਿਨ)", "Teachers (aur School Admins)", "शिक्षक (और स्कूल एडमिन)"],
    ["pol_type", "Document", "ਦਸਤਾਵੇਜ਼", "Document", "दस्तावेज़"],
    ["pol_scope", "Applies to", "ਕਿਸ ਉੱਤੇ ਲਾਗੂ", "Kispar lagu", "किस पर लागू"],
    ["pol_all", "All classes", "ਸਾਰੀਆਂ ਕਲਾਸਾਂ", "Sabhi classes", "सभी कक्षाएँ"],
    ["pol_text", "Text (you can write many lines)", "ਲਿਖਤ (ਕਈ ਲਾਈਨਾਂ ਲਿਖ ਸਕਦੇ ਹੋ)", "Text (kai lines likh sakte ho)", "पाठ (कई पंक्तियाँ लिख सकते हैं)"],
    ["pol_tpl_ins", "Insert template", "ਟੈਂਪਲੇਟ ਪਾਓ", "Template daalo", "टेम्पलेट डालें"],
    ["pol_tpl_dl", "Download template", "ਟੈਂਪਲੇਟ ਡਾਊਨਲੋਡ", "Template download", "टेम्पलेट डाउनलोड"],
    ["pol_upload", "Upload .txt / .md file", "ਫ਼ਾਈਲ ਅੱਪਲੋਡ (.txt / .md)", "File upload (.txt / .md)", "फ़ाइल अपलोड (.txt / .md)"],
    ["pol_file_big", "File is too big (max 300 KB).", "ਫ਼ਾਈਲ ਬਹੁਤ ਵੱਡੀ ਹੈ (ਵੱਧ ਤੋਂ ਵੱਧ 300 KB)।", "File bahut badi hai (max 300 KB).", "फ़ाइल बहुत बड़ी है (अधिकतम 300 KB)।"],
    ["pol_file_type", "Please choose a .txt or .md text file.", "ਕਿਰਪਾ ਕਰਕੇ .txt ਜਾਂ .md ਫ਼ਾਈਲ ਚੁਣੋ।", "Kripya .txt ya .md file chuno.", "कृपया .txt या .md फ़ाइल चुनें।"],
    ["pol_note", "If you change the text, everyone it applies to must accept it again and gets a notification.", "ਜੇ ਤੁਸੀਂ ਲਿਖਤ ਬਦਲੋਗੇ ਤਾਂ ਸਭ ਨੂੰ ਦੁਬਾਰਾ ਮੰਨਣਾ ਪਵੇਗਾ ਅਤੇ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਮਿਲੇਗੀ।", "Agar text badloge to sabhi ko dobara accept karna hoga aur notification milegi.", "यदि आप पाठ बदलेंगे तो सभी को दोबारा मानना होगा और सूचना मिलेगी।"],
    ["pol_none", "No documents yet. Users will see nothing until you add one.", "ਹਾਲੇ ਕੋਈ ਦਸਤਾਵੇਜ਼ ਨਹੀਂ। ਜਦ ਤੱਕ ਤੁਸੀਂ ਨਹੀਂ ਜੋੜਦੇ ਕੋਈ ਕੁਝ ਨਹੀਂ ਦੇਖੇਗਾ।", "Abhi koi document nahi. Jab tak aap nahi jodte koi kuch nahi dekhega.", "अभी कोई दस्तावेज़ नहीं। जब तक आप नहीं जोड़ते कोई कुछ नहीं देखेगा।"],
    ["pol_version", "Version", "ਵਰਜਨ", "Version", "संस्करण"],
    ["legal_title", "Before you continue", "ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ", "Aage badhne se pehle", "आगे बढ़ने से पहले"],
    ["legal_agree_pre", "I have read and I agree to the ", "ਮੈਂ ਪੜ੍ਹ ਲਿਆ ਹੈ ਅਤੇ ਮੈਂ ਮੰਨਦਾ/ਮੰਨਦੀ ਹਾਂ: ", "Maine padh liya hai aur main maanta/maanti hoon: ", "मैंने पढ़ लिया है और मैं मानता/मानती हूँ: "],
    ["legal_terms", "Terms and Conditions", "ਸ਼ਰਤਾਂ ਅਤੇ ਨਿਯਮ", "Terms and Conditions", "नियम और शर्तें"],
    ["legal_privacy", "Privacy Policy", "ਪ੍ਰਾਈਵੇਸੀ ਨੀਤੀ", "Privacy Policy", "गोपनीयता नीति"],
    ["legal_and", "and", "ਅਤੇ", "aur", "और"],
    ["legal_hint", "Tap the highlighted words to read everything, then agree at the bottom.", "ਸਭ ਕੁਝ ਪੜ੍ਹਨ ਲਈ ਚਮਕਦਾਰ ਸ਼ਬਦਾਂ ‘ਤੇ ਟੈਪ ਕਰੋ, ਫਿਰ ਹੇਠਾਂ ਸਹਿਮਤ ਹੋਵੋ।", "Sab kuch padhne ke liye highlighted words par tap karo, phir neeche agree karo.", "सब कुछ पढ़ने के लिए चमकते शब्दों पर टैप करें, फिर नीचे सहमत हों।"],
    ["legal_popup_title", "Terms and Conditions and Privacy Policy", "ਸ਼ਰਤਾਂ ਅਤੇ ਪ੍ਰਾਈਵੇਸੀ ਨੀਤੀ", "Terms and Conditions aur Privacy Policy", "नियम और शर्तें तथा गोपनीयता नीति"],
    ["legal_checkbox", "I have read everything and I agree", "ਮੈਂ ਸਭ ਪੜ੍ਹ ਲਿਆ ਹੈ ਅਤੇ ਮੈਂ ਸਹਿਮਤ ਹਾਂ", "Maine sab padh liya aur main agree hoon", "मैंने सब पढ़ लिया है और मैं सहमत हूँ"],
    ["tk_gone", "This request was deleted.", "ਇਹ ਬੇਨਤੀ ਹਟਾ ਦਿੱਤੀ ਗਈ ਹੈ।", "Ye request delete ho chuki hai.", "यह अनुरोध हटा दिया गया है।"],
    ["tut_tap", "Tap to hear the voice", "ਆਵਾਜ਼ ਸੁਣਨ ਲਈ ਟੈਪ ਕਰੋ", "Awaaz sunne ke liye tap karo", "आवाज़ सुनने के लिए टैप करें"],
    ["req_imgs", "Images each student must upload (1 to 10)", "ਹਰ ਵਿਦਿਆਰਥੀ ਕਿੰਨੀਆਂ ਤਸਵੀਰਾਂ ਅੱਪਲੋਡ ਕਰੇ (1 ਤੋਂ 10)", "Har student kitni images upload kare (1 se 10)", "हर विद्यार्थी कितने चित्र अपलोड करे (1 से 10)"],
    ["img_n_of", "Image {a} of {b}", "ਤਸਵੀਰ {a} / {b}", "Image {a} / {b}", "चित्र {a} / {b}"],
    ["imgs_need", "This activity needs {n} image(s).", "ਇਸ ਗਤੀਵਿਧੀ ਨੂੰ {n} ਤਸਵੀਰ(ਾਂ) ਚਾਹੀਦੀਆਂ ਹਨ।", "Is activity ko {n} image(s) chahiye.", "इस गतिविधि को {n} चित्र चाहिए।"],
    ["imgs_pick_all", "Please add all the required images.", "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੀਆਂ ਲੋੜੀਂਦੀਆਂ ਤਸਵੀਰਾਂ ਜੋੜੋ।", "Kripya sabhi zaroori images jodo.", "कृपया सभी आवश्यक चित्र जोड़ें।"],
];
for (const [k, en, pa, hi, hd] of ROWS11) {
    DICT.en[k] = en;
    DICT.pa[k] = pa;
    DICT.hi[k] = hi;
    DICT.hd[k] = hd;
}
const LangCtx = createContext({
    lang: "hi", setLang: () => { }, t: (k) => k,
});
const useT = () => useContext(LangCtx);
/* ============================ API + helpers ============================ */
const BRAND = { name: "ThinkDesk", tagline: "Less chat, more class.", creator: "Sonu Dhamija", email: "becreativethink3@gmail.com", files: "https://drive.google.com/drive/folders/1mDsW-mIP6MFXTQg6NUbgw9NLrfYp5kRW",
    lockup: "data:image/png;base64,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",
    mascot: "data:image/png;base64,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",
    mascotBig: "data:image/png;base64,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" };
const PORTAL_ICON = { "schooladmin": "data:image/png;base64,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", "student": "data:image/png;base64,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", "teacher": "data:image/png;base64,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", "admin": "data:image/png;base64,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" };
const BRAND_CSS = ".td-glow{animation:td-glow 1.6s ease-in-out infinite}@keyframes td-glow{0%,100%{box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 25%,transparent),0 0 12px color-mix(in srgb,var(--c) 35%,transparent)}50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 20%,transparent),0 0 26px color-mix(in srgb,var(--c) 55%,transparent)}}.td-caret{display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-2px;background:currentColor;animation:td-blink 1s steps(2) infinite}@keyframes td-blink{50%{opacity:0}}:root{--brand:#4f52e1;--navy:#1a213e;--accent:#f47b3c}body{font-family:'Poppins',system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Gurmukhi','Noto Sans Devanagari',sans-serif;color:#1a213e}\n.brand-bg{background:linear-gradient(135deg,#e0e4ff 0%,#efeaff 40%,#ffe9dc 100%);background-attachment:fixed}\n@keyframes td-up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n@keyframes td-pop{0%{opacity:0;transform:scale(.85)}70%{transform:scale(1.04)}100%{opacity:1;transform:none}}\n@keyframes td-type{from{width:0}to{width:var(--w,100%)}}\n@keyframes td-fill{from{width:0}to{width:var(--w,100%)}}\n@keyframes td-finger{0%{opacity:0;transform:translate(var(--dx,0),var(--dy,-34px))}25%{opacity:1}60%{transform:translate(0,0) scale(1)}70%{transform:scale(.8)}100%{opacity:1;transform:translate(0,0) scale(1)}}\n@keyframes td-ring{0%,100%{transform:rotate(0)}10%,30%{transform:rotate(14deg)}20%,40%{transform:rotate(-14deg)}50%{transform:rotate(0)}}\n@keyframes td-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n.td-up{animation:td-up .5s ease backwards;animation-delay:var(--d,0s)}\n.td-pop{animation:td-pop .45s ease backwards;animation-delay:var(--d,0s)}\n.td-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;width:0;animation:td-type .8s steps(14) forwards;animation-delay:var(--d,0s)}\n.td-fill{width:0;animation:td-fill 1.6s ease forwards;animation-delay:var(--d,0s)}\n.td-finger{position:absolute;opacity:0;animation:td-finger 1.2s ease forwards;animation-delay:var(--d,0s)}\n.td-ring{transform-origin:50% 0;animation:td-ring 1.6s ease-in-out infinite}\n.td-float{animation:td-float 3s ease-in-out infinite}\n@media (prefers-reduced-motion:reduce){.td-up,.td-pop,.td-ring,.td-float{animation:none!important}.td-type,.td-fill{animation-duration:.01s!important;animation-delay:0s!important}.td-finger{animation:none!important;opacity:1}}";
// which installable app this is: by the page address, or (after login) school admin has its own
let BRAND_PORTAL = "";
const portalFromHash = () => (/#\/?(student|teacher|admin)/.exec(location.hash || "") || [])[1] || "";
function applyBrand(override) {
    try {
        document.title = BRAND.name;
        if (!document.getElementById("brand-css")) {
            const st = document.createElement("style");
            st.id = "brand-css";
            st.textContent = BRAND_CSS;
            document.head.appendChild(st);
            const f = document.createElement("link");
            f.rel = "stylesheet";
            f.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
            document.head.appendChild(f);
        }
        let ic = document.querySelector("link[rel~='icon']");
        if (!ic) {
            ic = document.createElement("link");
            ic.rel = "icon";
            document.head.appendChild(ic);
        }
        ic.type = "image/png";
        ic.href = BRAND.mascot;
        let tc = document.querySelector("meta[name='theme-color']");
        if (!tc) {
            tc = document.createElement("meta");
            tc.name = "theme-color";
            document.head.appendChild(tc);
        }
        tc.content = "#4f52e1";
        // each portal installs as its own app: its own manifest (id, start_url, name, icons)
        const pt = override || portalFromHash();
        if (pt && PORTAL_ICON[pt]) {
            BRAND_PORTAL = pt;
            let ml = document.querySelector("link[rel='manifest']");
            if (!ml) {
                ml = document.createElement("link");
                ml.rel = "manifest";
                document.head.appendChild(ml);
            }
            ml.href = `manifest-${pt}.json`;
            let at = document.querySelector("link[rel='apple-touch-icon']");
            if (!at) {
                at = document.createElement("link");
                at.rel = "apple-touch-icon";
                document.head.appendChild(at);
            }
            at.href = PORTAL_ICON[pt];
            ic.href = PORTAL_ICON[pt];
            const tt = { student: "TD Student", teacher: "TD Teacher", admin: "TD Admin", schooladmin: "TD School" }[pt];
            document.title = `${BRAND.name} ${pt === "schooladmin" ? "School Admin" : pt.charAt(0).toUpperCase() + pt.slice(1)}`;
            let am = document.querySelector("meta[name='apple-mobile-web-app-title']");
            if (!am) {
                am = document.createElement("meta");
                am.name = "apple-mobile-web-app-title";
                document.head.appendChild(am);
            }
            am.content = tt;
            tc.content = { student: "#4f52e1", teacher: "#f47b3c", admin: "#0f766e", schooladmin: "#7c3aed" }[pt];
        }
        // own service worker file + narrow scope: it never touches the other project (games) in this repository
        if ("serviceWorker" in navigator && location.protocol === "https:")
            navigator.serviceWorker.register("thinkdesk-sw.js", { scope: location.pathname }).catch(() => { });
    }
    catch { /* ignore */ }
}
// ---- real push notifications (arrive even when the site is closed) ----
const b64ToU8 = (s) => { const p = "=".repeat((4 - (s.length % 4)) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, (c) => c.charCodeAt(0)); };
let PUSH_DONE = "";
async function pushSetup(role) {
    try {
        if (!canNotify() || Notification.permission !== "granted" || !("serviceWorker" in navigator) || !("PushManager" in window))
            return;
        const tag = `${role}:${tokenStore(role).getItem(TOKEN_KEY[role]) ?? ""}`;
        if (PUSH_DONE === tag)
            return;
        const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(undefined), 4000))]);
        if (!reg)
            return;
        const k = (await api("push_key", {}, role)).key;
        if (!k)
            return;
        let sub = await reg.pushManager.getSubscription();
        if (!sub)
            sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(k) });
        const j = sub.toJSON();
        await api("push_subscribe", { endpoint: j.endpoint, keys: j.keys, portal: portalFromHash() || (role === "student" ? "student" : "teacher") }, role);
        PUSH_DONE = tag;
    }
    catch { /* push is optional */ }
}
// on logout: forget this phone so the next person on a shared phone does not get this account's alerts
async function pushOff(role) {
    try {
        if (!("serviceWorker" in navigator))
            return;
        const reg = await Promise.race([navigator.serviceWorker.getRegistration(), new Promise((r) => setTimeout(() => r(undefined), 1500))]);
        const sub = reg ? await reg.pushManager.getSubscription() : null;
        if (!sub)
            return;
        const ep = sub.endpoint;
        await Promise.race([api("push_unsubscribe", { endpoint: ep }, role).catch(() => null), new Promise((r) => setTimeout(r, 2500))]);
        await sub.unsubscribe().catch(() => null);
    }
    catch { /* ignore */ }
}
function Logo({ className = "h-10" }) { return _jsx("img", { src: BRAND.lockup, alt: BRAND.name, className: `${className} w-auto select-none`, draggable: false }); }
function Mascot({ className = "h-9 w-9" }) { return _jsx("img", { src: BRAND.mascot, alt: BRAND.name, className: `${className} select-none object-contain`, draggable: false }); }
// ---------- v10: notifications, progress bars, bars card, welcome bar ----------
const NK_HEAD = { activity: "n_activity", reminder: "n_reminder", notice: "n_notice", doubt: "n_doubt", leave: "n_leave", class: "n_class", ticket: "n_ticket", legal: "n_legal" };
const NK_ICON = { activity: ClipboardList, reminder: Bell, notice: Bell, doubt: MessageSquare, leave: CalendarDays, class: Building2, ticket: LifeBuoy, legal: ShieldCheck };
const canNotify = () => typeof window !== "undefined" && "Notification" in window;
const notifyPerm = () => { try {
    return canNotify() ? Notification.permission : "unsupported";
}
catch {
    return "unsupported";
} };
async function askNotify() { try {
    const p = await Notification.requestPermission();
    if (p === "granted") {
        pushSetup(location.hash.includes("student") ? "student" : "staff");
    }
    return p;
}
catch {
    return "denied";
} }
// uses the service worker when there is one (the only way phones allow it), else a plain Notification
async function pushNote(title, body, tag) {
    try {
        if (!canNotify() || Notification.permission !== "granted")
            return;
        try {
            const reg = "serviceWorker" in navigator ? await Promise.race([navigator.serviceWorker.getRegistration(), new Promise((r) => setTimeout(() => r(undefined), 1500))]) : undefined;
            if (reg && reg.showNotification) {
                await reg.showNotification(title, { body, icon: BRAND.mascot, badge: BRAND.mascot, tag, vibrate: [120, 60, 120] });
                return;
            }
        }
        catch { /* fall back to a plain notification */ }
        new Notification(title, { body, icon: BRAND.mascot, tag });
    }
    catch { /* ignore */ }
}
function NotificationBell({ role, onOpen }) {
    const { t } = useT();
    const [items, setItems] = useState([]), [unread, setUnread] = useState(0), [open, setOpen] = useState(false), [perm, setPerm] = useState(notifyPerm());
    const seen = useRef(null);
    const tr = useRef(t);
    tr.current = t;
    const head = (n) => tr.current(NK_HEAD[n.kind] ?? "n_activity");
    const load = useCallback(async () => {
        try {
            const r = await api("my_notifications", {}, role);
            pushSetup(role);
            const list = r.notifications ?? [];
            if (seen.current) {
                for (const n of list) {
                    if (!n.read_at && !seen.current.has(n.id)) {
                        pushNote(head(n), n.title, n.id);
                        notify(`🔔 ${head(n)}: ${n.title}`);
                    }
                }
            }
            seen.current = new Set(list.map((n) => n.id));
            setItems(list);
            setUnread(r.unread ?? 0);
        }
        catch { /* keep what we have */ }
    }, [role]);
    useEffect(() => {
        load();
        const iv = setInterval(load, 60000);
        const vis = () => { if (document.visibilityState === "visible")
            load(); };
        document.addEventListener("visibilitychange", vis);
        return () => { clearInterval(iv); document.removeEventListener("visibilitychange", vis); };
    }, [load]);
    const markAll = async () => { try {
        await api("notifications_read", { all: true }, role);
        setItems((l) => l.map((n) => ({ ...n, read_at: n.read_at ?? new Date().toISOString() })));
        setUnread(0);
    }
    catch { /* ignore */ } };
    const click = async (n) => {
        setOpen(false);
        if (!n.read_at) {
            setItems((l) => l.map((x) => (x.id === n.id ? { ...x, read_at: new Date().toISOString() } : x)));
            setUnread((u) => Math.max(0, u - 1));
            api("notifications_read", { ids: [n.id] }, role).catch(() => { });
        }
        onOpen(n);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", "data-testid": "bell", "data-tut": "bell", "aria-label": t("notif_title"), onClick: () => { setOpen(true); load(); }, className: "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4f52e1] hover:bg-indigo-50", children: [_jsx(Bell, { className: `h-6 w-6 ${unread > 0 ? "td-ring" : ""}` }), unread > 0 && _jsx("span", { "data-testid": "bell-badge", className: "td-pop absolute right-0.5 top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#f47b3c] px-1 text-[11px] font-bold text-white", children: unread > 9 ? "9+" : unread })] }), open && (_jsx("div", { "data-notif-overlay": true, className: "fixed inset-0 z-[70] bg-slate-900/20", onClick: () => setOpen(false), children: _jsxs("div", { role: "dialog", "aria-label": t("notif_title"), onClick: (e) => e.stopPropagation(), className: "td-pop absolute right-2 top-14 w-[calc(100vw-1rem)] max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200", children: [_jsxs("div", { className: "flex items-center justify-between gap-2 bg-gradient-to-r from-[#4f52e1] to-[#6b6ff0] px-4 py-3 text-white", children: [_jsx("p", { className: "font-semibold", children: t("notif_title") }), unread > 0 && _jsx("button", { type: "button", onClick: markAll, className: "rounded-lg bg-white/20 px-2 py-1 text-xs font-medium hover:bg-white/30", children: t("notif_all_read") })] }), perm === "default" && _jsxs("button", { type: "button", onClick: async () => setPerm(await askNotify()), className: "block w-full bg-amber-50 px-4 py-2 text-left text-xs font-medium text-amber-800", children: ["\uD83D\uDD14 ", t("allow_notif")] }), perm === "denied" && _jsx("p", { className: "bg-slate-50 px-4 py-2 text-xs text-slate-600", children: t("notif_blocked") }), _jsx("div", { className: "max-h-[60vh] overflow-y-auto", children: !items.length ? _jsx("p", { className: "p-6 text-center text-sm text-slate-500", children: t("notif_none") }) : items.map((n) => {
                                const I = NK_ICON[n.kind] ?? Bell;
                                return (_jsxs("button", { type: "button", onClick: () => click(n), className: `flex w-full items-start gap-3 border-t border-slate-100 px-4 py-3 text-left hover:bg-indigo-50/50 ${n.read_at ? "" : "bg-indigo-50/40"}`, children: [_jsx("span", { className: "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white", children: _jsx(I, { className: "h-4 w-4" }) }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "block text-xs font-semibold text-[#4f52e1]", children: t(NK_HEAD[n.kind] ?? "n_activity") }), _jsx("span", { className: "block break-words text-sm font-medium text-[#1a213e]", children: n.title }), n.body && _jsx("span", { className: "block line-clamp-2 break-words text-xs text-slate-500", children: n.body }), _jsx("span", { className: "block text-[11px] text-slate-400", children: fmtTs(n.created_at) })] }), !n.read_at && _jsx("span", { className: "mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f47b3c]" })] }, n.id));
                            }) })] }) }))] }));
}
function TutBtnC({ tid }) { const { start } = useTut(); return _jsx(TutBtn, { onClick: () => start(tid) }); }
function WelcomeBarC({ portal, tid }) { const { start } = useTut(); return _jsx(WelcomeBar, { portal: portal, onTutorial: () => start(tid) }); }
function TutBtn({ onClick }) {
    const { t } = useT();
    return (_jsx("button", { type: "button", "data-testid": "tut-btn", "aria-label": t("tut_title"), title: t("tut_title"), onClick: onClick, className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#f47b3c] hover:bg-orange-50", children: _jsxs("svg", { viewBox: "0 0 24 24", className: "h-6 w-6", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("circle", { cx: "12", cy: "12", r: "9" }), _jsx("path", { d: "M10 8.5v7l6-3.5z", fill: "currentColor" })] }) }));
}
function WelcomeBar({ portal, onTutorial }) {
    const { t } = useT();
    const key = `tdesk_welcome_${portal}`;
    const [hide, setHide] = useState(() => { try {
        return localStorage.getItem(key) === "1";
    }
    catch {
        return false;
    } });
    const [perm, setPerm] = useState(notifyPerm());
    if (hide)
        return null;
    const close = () => { try {
        localStorage.setItem(key, "1");
    }
    catch { /* ignore */ } setHide(true); };
    return (_jsxs("div", { "data-testid": "welcome", className: "td-up relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#4f52e1] via-[#6b6ff0] to-[#a78bfa] p-4 text-white shadow-lg", children: [_jsx("button", { type: "button", onClick: close, "aria-label": t("tut_close"), className: "absolute right-2 top-2 rounded-full px-2 py-0.5 text-sm hover:bg-white/20", children: "\u2715" }), _jsxs("div", { className: "flex items-center gap-3 pr-6", children: [_jsx("div", { className: "td-float shrink-0 rounded-2xl bg-white p-1.5", children: _jsx(Mascot, { className: "h-10 w-10" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "font-bold leading-tight", children: t("welcome_title") }), _jsx("p", { className: "text-xs text-indigo-100", children: t("welcome_sub") })] })] }), _jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: _jsxs("button", { type: "button", onClick: onTutorial, className: "rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#4f52e1] hover:bg-indigo-50", children: ["\u25B6 ", t("watch_tut")] }) })] }));
}
function ProgBar({ pct, tone = "emerald" }) {
    const g = tone === "emerald" ? "from-emerald-400 to-teal-500" : "from-indigo-500 to-violet-500";
    return _jsx("div", { className: "h-3 overflow-hidden rounded-full bg-slate-100", children: _jsx("div", { className: `h-full rounded-full bg-gradient-to-r ${g} transition-[width] duration-700`, style: { width: `${Math.max(0, Math.min(100, pct))}%` } }) });
}
const fillT = (s, o) => Object.keys(o).reduce((a, k) => a.split(`{${k}}`).join(String(o[k])), s);
// "X of N students submitted" for ONE activity, with a ⋮ menu: notify the students who have not submitted
function SubmitProgress({ id }) {
    const { t } = useT();
    const { data, err, reload } = useLoad(() => api("activity_progress", { activity_id: id }), [id]);
    const [showP, setShowP] = useState(false);
    if (err)
        return _jsx("p", { className: "rounded-xl bg-red-50 p-3 text-sm text-red-700", children: err });
    if (!data)
        return _jsx(Spinner, {});
    const pend = data.total - data.submitted;
    const pct = data.total ? Math.round((data.submitted / data.total) * 100) : 0;
    const notifyAll = async () => {
        if (!window.confirm(fillT(t("notify_pending_n"), { n: pend }) + "?"))
            return;
        try {
            const r = await api("notify_pending", { activity_id: id });
            notify(fillT(t("notified_n"), { n: r.notified ?? 0 }));
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    return (_jsxs(Card, { className: "td-up", children: [_jsxs("div", { "data-tut": "progress", className: "mb-2 flex items-start justify-between gap-2", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "truncate text-sm font-semibold text-[#1a213e]", children: data.activity.title }), _jsxs("p", { "data-testid": "progress-text", className: "text-sm text-slate-600", children: [fillT(t("submitted_of"), { a: data.submitted, b: data.total }), " \u00B7 ", pct, "%", data.late > 0 ? ` · ${fillT(t("late_n"), { n: data.late })}` : ""] })] }), _jsx(Kebab, { items: [
                            { label: fillT(t("notify_pending_n"), { n: pend }), Icon: Bell, onClick: notifyAll, hidden: pend === 0 || data.activity.status !== "published" },
                            { label: showP ? t("hide_pending") : t("show_pending"), Icon: Users, onClick: () => setShowP((v) => !v), hidden: pend === 0 },
                            { label: t("refresh"), Icon: Activity, onClick: reload },
                        ] })] }), _jsx("div", { "data-tut": "prog-bar", children: _jsx(ProgBar, { pct: pct }) }), pend === 0 && data.total > 0 && _jsx("p", { className: "mt-2 text-sm font-medium text-emerald-700", children: t("all_done") }), showP && pend > 0 && (_jsx("div", { className: "td-up mt-3 max-h-48 space-y-1 overflow-y-auto rounded-xl bg-slate-50 p-3 text-sm", children: data.pending.map((p) => _jsxs("p", { className: "flex justify-between gap-2", children: [_jsx("span", { className: "truncate", children: p.student_name }), _jsxs("span", { className: "text-slate-500", children: [t("roll"), " ", p.roll_number] })] }, p.id)) }))] }));
}
function BarCard({ title, parts }) {
    const total = Math.max(1, parts.reduce((a, p) => a + p.n, 0));
    return (_jsxs(Card, { className: "td-up", children: [_jsx("p", { className: "mb-3 text-sm font-semibold text-[#1a213e]", children: title }), _jsx("div", { className: "flex h-4 overflow-hidden rounded-full bg-slate-100", children: parts.map((p) => _jsx("div", { className: `${p.c} transition-[width] duration-700`, style: { width: `${(p.n / total) * 100}%` } }, p.label)) }), _jsx("div", { className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600", children: parts.map((p) => _jsxs("span", { className: "inline-flex items-center gap-1", children: [_jsx("i", { className: `inline-block h-2.5 w-2.5 rounded-full ${p.c}` }), p.label, " ", p.n] }, p.label)) })] }));
}
const NARR = { "student-1": ["Choose your school, class and roll number to sign in. New or reset account? Tick “First time login”, enter your e-Punjab ID and date of birth, then set your own password.", "ਆਪਣਾ ਸਕੂਲ, ਕਲਾਸ ਅਤੇ ਰੋਲ ਨੰਬਰ ਚੁਣ ਕੇ ਲਾਗਇਨ ਕਰੋ। ਨਵਾਂ ਜਾਂ ਰੀਸੈੱਟ ਖਾਤਾ ਹੈ ਤਾਂ “ਪਹਿਲੀ ਵਾਰ ਲਾਗਇਨ” ਚੁਣੋ, ਈ-ਪੰਜਾਬ ਆਈਡੀ ਅਤੇ ਜਨਮ ਮਿਤੀ ਭਰੋ, ਫਿਰ ਆਪਣਾ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਓ।", "Apna school, class aur roll number chun kar login karo. Naya ya reset account hai to “First time login” tick karo, e-Punjab ID aur date of birth bharo, phir apna naya password banao."], "student-2": ["The Activities tab shows every task from your teacher. Pending ones are marked. Tap an activity to read the details, instructions and deadline.", "ਗਤੀਵਿਧੀਆਂ ਟੈਬ ਵਿੱਚ ਤੁਹਾਡੇ ਅਧਿਆਪਕ ਦੇ ਸਾਰੇ ਕੰਮ ਦਿਖਦੇ ਹਨ। ਬਾਕੀ ਕੰਮਾਂ ‘ਤੇ ਨਿਸ਼ਾਨ ਹੁੰਦਾ ਹੈ। ਕਿਸੇ ਗਤੀਵਿਧੀ ‘ਤੇ ਟੈਪ ਕਰਕੇ ਵੇਰਵਾ, ਹਦਾਇਤਾਂ ਅਤੇ ਆਖ਼ਰੀ ਮਿਤੀ ਪੜ੍ਹੋ।", "Activities tab mein teacher ke saare kaam dikhte hain. Baaki kaam par Pending ka nishaan hota hai. Kisi activity par tap karke details, instructions aur deadline padho."], "student-3": ["Upload your screenshot as JPG, PNG or WEBP up to 10 MB. Late work is still accepted but marked Late. If your teacher allows it, you can replace your file.", "ਆਪਣਾ ਸਕ੍ਰੀਨਸ਼ਾਟ JPG, PNG ਜਾਂ WEBP ਵਿੱਚ, ਵੱਧ ਤੋਂ ਵੱਧ 10 MB ਤੱਕ ਅੱਪਲੋਡ ਕਰੋ। ਦੇਰ ਨਾਲ ਜਮ੍ਹਾਂ ਕੀਤਾ ਕੰਮ ਵੀ ਮਨਜ਼ੂਰ ਹੈ, ਪਰ “ਲੇਟ” ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ। ਅਧਿਆਪਕ ਇਜਾਜ਼ਤ ਦੇਵੇ ਤਾਂ ਫ਼ਾਈਲ ਬਦਲ ਸਕਦੇ ਹੋ।", "Apna screenshot JPG, PNG ya WEBP mein, max 10 MB tak upload karo. Late kaam bhi chalta hai, par Late likha jaata hai. Teacher allow kare to file badal bhi sakte ho."], "student-4": ["The bell at the top shows new activities, reminders and notices. Tap a notification to open it straight away. Allow browser notifications so you never miss anything.", "ਉੱਪਰ ਘੰਟੀ ਵਿੱਚ ਨਵੀਆਂ ਗਤੀਵਿਧੀਆਂ, ਯਾਦ-ਪੱਤਰ ਅਤੇ ਨੋਟਿਸ ਦਿਖਦੇ ਹਨ। ਕਿਸੇ ਨੋਟੀਫਿਕੇਸ਼ਨ ‘ਤੇ ਟੈਪ ਕਰਕੇ ਸਿੱਧਾ ਖੋਲ੍ਹੋ। ਬ੍ਰਾਊਜ਼ਰ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ ਤਾਂ ਜੋ ਕੁਝ ਵੀ ਖੁੰਝੇ ਨਾ।", "Upar bell mein nayi activities, reminders aur notices dikhte hain. Kisi notification par tap karke seedha kholo. Browser notifications allow karo taaki kuch miss na ho."], "student-5": ["Stuck on an activity? Ask a doubt and attach a screenshot. Your teacher replies in the same thread, and you can see the status: Open, Answered or Resolved.", "ਕਿਸੇ ਗਤੀਵਿਧੀ ਵਿੱਚ ਅਟਕ ਗਏ? ਸ਼ੱਕ ਪੁੱਛੋ ਅਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਨਾਲ ਲਗਾਓ। ਅਧਿਆਪਕ ਉਸੇ ਥ੍ਰੈੱਡ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਸਥਿਤੀ ਦਿਖਦੀ ਹੈ: ਖੁੱਲ੍ਹਾ, ਜਵਾਬ ਦਿੱਤਾ ਜਾਂ ਹੱਲ।", "Kisi activity mein atak gaye? Doubt poochho aur screenshot lagao. Teacher usi thread mein reply karta hai, aur status dikhta hai: Open, Answered ya Resolved."], "student-6": ["Apply for leave with dates, a reason and an optional file. Overlapping dates are blocked, and all your past applications stay in your history.", "ਤਾਰੀਖਾਂ, ਕਾਰਨ ਅਤੇ ਚਾਹੋ ਤਾਂ ਫ਼ਾਈਲ ਨਾਲ ਛੁੱਟੀ ਦੀ ਅਰਜ਼ੀ ਦਿਓ। ਇੱਕ ਦੂਜੇ ਨਾਲ ਟਕਰਾਉਂਦੀਆਂ ਤਾਰੀਖਾਂ ਨਹੀਂ ਚੱਲਦੀਆਂ, ਅਤੇ ਪੁਰਾਣੀਆਂ ਅਰਜ਼ੀਆਂ ਤੁਹਾਡੇ ਇਤਿਹਾਸ ਵਿੱਚ ਰਹਿੰਦੀਆਂ ਹਨ।", "Dates, reason aur chaho to file ke saath leave apply karo. Overlap hone wali dates block hoti hain, aur purani applications history mein rehti hain."], "student-7": ["Need help? Open Help and Support to send a request, or email us from the contact card. You can change the language from the top, and your password from Profile.", "ਮਦਦ ਚਾਹੀਦੀ ਹੈ? ਮਦਦ ਅਤੇ ਸਹਾਇਤਾ ਖੋਲ੍ਹ ਕੇ ਬੇਨਤੀ ਭੇਜੋ, ਜਾਂ ਸੰਪਰਕ ਕਾਰਡ ਤੋਂ ਈਮੇਲ ਕਰੋ। ਭਾਸ਼ਾ ਉੱਪਰੋਂ ਅਤੇ ਪਾਸਵਰਡ ਪ੍ਰੋਫ਼ਾਈਲ ਤੋਂ ਬਦਲ ਸਕਦੇ ਹੋ।", "Madad chahiye? Help and Support kholkar request bhejo, ya contact card se email karo. Language upar se aur password Profile se badal sakte ho."], "teacher-1": ["Sign in with your username and password. The dashboard shows your students and colourful bars for submissions, leaves, doubts and activities.", "ਆਪਣੇ ਯੂਜ਼ਰਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਨਾਲ ਲਾਗਇਨ ਕਰੋ। ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਤੁਹਾਡੇ ਵਿਦਿਆਰਥੀ ਅਤੇ ਜਮ੍ਹਾਂ ਕੰਮ, ਛੁੱਟੀਆਂ, ਸ਼ੱਕ ਅਤੇ ਗਤੀਵਿਧੀਆਂ ਦੇ ਰੰਗੀਨ ਬਾਰ ਦਿਖਦੇ ਹਨ।", "Username aur password se login karo. Dashboard mein aapke students aur submissions, leaves, doubts aur activities ke rangeen bars dikhte hain."], "teacher-2": ["Create an activity for one or many classes. Add instructions, a deadline and an optional file, then publish. Your students get a notification straight away.", "ਇੱਕ ਜਾਂ ਕਈ ਕਲਾਸਾਂ ਲਈ ਗਤੀਵਿਧੀ ਬਣਾਓ। ਹਦਾਇਤਾਂ, ਆਖ਼ਰੀ ਮਿਤੀ ਅਤੇ ਚਾਹੋ ਤਾਂ ਫ਼ਾਈਲ ਜੋੜੋ, ਫਿਰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ। ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਤੁਰੰਤ ਨੋਟੀਫਿਕੇਸ਼ਨ ਮਿਲਦੀ ਹੈ।", "Ek ya kai classes ke liye activity banao. Instructions, deadline aur chaho to file jodo, phir publish karo. Students ko turant notification milti hai."], "teacher-3": ["Every activity shows how many students of the class have submitted. Tap the activity to open its screenshots.", "ਹਰ ਗਤੀਵਿਧੀ ਵਿੱਚ ਦਿਖਦਾ ਹੈ ਕਿ ਕਲਾਸ ਦੇ ਕਿੰਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਕੰਮ ਜਮ੍ਹਾਂ ਕੀਤਾ ਹੈ। ਗਤੀਵਿਧੀ ‘ਤੇ ਟੈਪ ਕਰਕੇ ਉਸਦੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਖੋਲ੍ਹੋ।", "Har activity mein dikhta hai ki class ke kitne students ne kaam jama kiya. Activity par tap karke uske screenshots kholo."], "teacher-4": ["On the Screenshots page the bar shows submitted out of total students. Open its three-dot menu to notify everyone who has not submitted, or to see who is pending.", "ਸਕ੍ਰੀਨਸ਼ਾਟ ਪੰਨੇ ‘ਤੇ ਬਾਰ ਵਿੱਚ ਕੁੱਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚੋਂ ਜਮ੍ਹਾਂ ਕਰਨ ਵਾਲੇ ਦਿਖਦੇ ਹਨ। ਇਸਦੇ ਤਿੰਨ ਬਿੰਦੀਆਂ ਵਾਲੇ ਮੀਨੂ ਤੋਂ ਬਾਕੀ ਸਭ ਨੂੰ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜੋ, ਜਾਂ ਦੇਖੋ ਕੌਣ ਰਹਿੰਦਾ ਹੈ।", "Screenshots page par bar mein total students mein se kitno ne jama kiya, ye dikhta hai. Uske teen-dot menu se baaki sabko notification bhejo, ya dekho kaun pending hai."], "teacher-5": ["On the Students page add, edit, reset a password or add a photo from the three-dot menu, or import many by CSV. New doubts and leave applications reach you as notifications.", "ਵਿਦਿਆਰਥੀ ਪੰਨੇ ‘ਤੇ ਤਿੰਨ ਬਿੰਦੀਆਂ ਵਾਲੇ ਮੀਨੂ ਤੋਂ ਸੋਧ, ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਜਾਂ ਫ਼ੋਟੋ ਜੋੜੋ, ਜਾਂ CSV ਨਾਲ ਕਈ ਵਿਦਿਆਰਥੀ ਜੋੜੋ। ਨਵੇਂ ਸ਼ੱਕ ਅਤੇ ਛੁੱਟੀ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਨੋਟੀਫਿਕੇਸ਼ਨ ਵਜੋਂ ਮਿਲਦੀਆਂ ਹਨ।", "Students page par teen-dot menu se edit, password reset ya photo jodo, ya CSV se bahut saare students jodo. Naye doubts aur leave applications notification ke roop mein milte hain."], "teacher-6": ["Send a notice to one or more classes. Students see it in their Notices tab and as a notification.", "ਇੱਕ ਜਾਂ ਕਈ ਕਲਾਸਾਂ ਨੂੰ ਨੋਟਿਸ ਭੇਜੋ। ਵਿਦਿਆਰਥੀ ਇਸਨੂੰ ਨੋਟਿਸ ਟੈਬ ਵਿੱਚ ਅਤੇ ਨੋਟੀਫਿਕੇਸ਼ਨ ਵਜੋਂ ਦੇਖਦੇ ਹਨ।", "Ek ya kai classes ko notice bhejo. Students use Notices tab mein aur notification ke roop mein dekhte hain."], "teacher-7": ["Every card has a three-dot menu with edit and status actions such as publish, close and archive. This keeps the screen clean.", "ਹਰ ਕਾਰਡ ‘ਤੇ ਤਿੰਨ ਬਿੰਦੀਆਂ ਵਾਲਾ ਮੀਨੂ ਹੈ, ਜਿਸ ਵਿੱਚ ਸੋਧ ਅਤੇ ਸਥਿਤੀ ਦੇ ਕੰਮ ਹਨ, ਜਿਵੇਂ ਪ੍ਰਕਾਸ਼ਿਤ, ਬੰਦ ਅਤੇ ਆਰਕਾਈਵ। ਇਸ ਨਾਲ ਸਕ੍ਰੀਨ ਸਾਫ਼ ਰਹਿੰਦੀ ਹੈ।", "Har card par teen-dot menu hai jisme edit aur status actions hain, jaise publish, close aur archive. Isse screen saaf rehti hai."] };
// which sentence of the caption is being spoken now (0-based), by share of characters
function sentIdx(text, prog, nParts) {
    const ss = text.match(/[^.।!?]+[.।!?]*/g)?.filter((x) => x.trim()) ?? [text];
    const tot = ss.reduce((n, x) => n + x.length, 0) || 1;
    let acc = 0, k = 0;
    for (let j = 0; j < ss.length; j++) {
        acc += ss[j].length;
        if (prog * tot < acc - 0.0001 || j === ss.length - 1) {
            k = j;
            break;
        }
    }
    if (ss.length === nParts)
        return k;
    return Math.min(nParts - 1, Math.round(k * (nParts - 1) / Math.max(1, ss.length - 1)));
}
const NARRHD = {
    "student-2": "गतिविधियाँ टैब में शिक्षक के सारे काम दिखते हैं। बाकी कामों पर ‘पेंडिंग’ का निशान होता है। किसी गतिविधि पर टैप करके विवरण, निर्देश और अंतिम तिथि पढ़ें।",
    "student-3": "अपना स्क्रीनशॉट JPG, PNG या WEBP में, अधिकतम 10 MB तक अपलोड करें। देर से किया काम भी चलता है, पर ‘लेट’ लिखा जाता है। शिक्षक अनुमति दे तो फ़ाइल बदल भी सकते हैं।",
    "student-4": "ऊपर घंटी में नई गतिविधियाँ, रिमाइंडर और नोटिस दिखते हैं। किसी सूचना पर टैप करके सीधे खोलें। ब्राउज़र की सूचनाओं की अनुमति दें ताकि कुछ छूटे नहीं।",
    "student-5": "किसी गतिविधि में अटक गए? शंका पूछें और स्क्रीनशॉट लगाएँ। शिक्षक उसी थ्रेड में जवाब देता है और स्थिति दिखती है: खुला, जवाब दिया या हल हुआ।",
    "student-6": "तारीखें, कारण और चाहें तो फ़ाइल के साथ छुट्टी के लिए आवेदन करें। टकराने वाली तारीखें रुक जाती हैं और पुराने आवेदन इतिहास में रहते हैं।",
    "student-7": "मदद चाहिए? सहायता खोलकर अनुरोध भेजें, या संपर्क कार्ड से ईमेल करें। भाषा ऊपर से और पासवर्ड प्रोफ़ाइल से बदल सकते हैं।",
    "teacher-2": "एक या कई कक्षाओं के लिए गतिविधि बनाएँ। निर्देश, अंतिम तिथि और चाहें तो फ़ाइल जोड़ें, फिर प्रकाशित करें। विद्यार्थियों को तुरंत सूचना मिलती है।",
    "teacher-3": "हर गतिविधि में दिखता है कि कक्षा के कितने विद्यार्थियों ने काम जमा किया। गतिविधि पर टैप करके उसके स्क्रीनशॉट खोलें।",
    "teacher-4": "स्क्रीनशॉट पेज पर बार में कुल विद्यार्थियों में से कितनों ने जमा किया यह दिखता है। उसके तीन-बिंदु मेनू से बाकी सबको सूचना भेजें, या देखें कौन बाकी है।",
    "teacher-5": "विद्यार्थी पेज पर तीन-बिंदु मेनू से बदलाव करें, पासवर्ड रीसेट करें या फ़ोटो जोड़ें, या CSV से बहुत सारे विद्यार्थी जोड़ें। नई शंकाएँ और छुट्टी के आवेदन सूचना के रूप में मिलते हैं।",
    "teacher-6": "एक या कई कक्षाओं को नोटिस भेजें। विद्यार्थी उसे नोटिस टैब में और सूचना के रूप में देखते हैं।",
    "teacher-7": "हर कार्ड पर तीन-बिंदु मेनू है जिसमें बदलाव और स्थिति के विकल्प हैं, जैसे प्रकाशित, बंद और संग्रहित। इससे स्क्रीन साफ़ रहती है।",
};
const NN = (k) => [NARR[k][0], NARR[k][1], NARR[k][2], NARRHD[k]];
const tg = (n) => `[data-tut='${n}']`;
const MODAL_CLOSE = "div.z-50 button[aria-label=close]";
const TUTS = {
    student: [
        { sel: tg("me"), text: ["This is you: your name, school and class. Everything you do in ThinkDesk starts from here.", "ਇਹ ਤੁਸੀਂ ਹੋ: ਤੁਹਾਡਾ ਨਾਮ, ਸਕੂਲ ਅਤੇ ਕਲਾਸ। ThinkDesk ਵਿੱਚ ਹਰ ਕੰਮ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।", "Ye aap ho: aapka naam, school aur class. ThinkDesk mein har kaam yahin se shuru hota hai.", "यह आप हैं: आपका नाम, स्कूल और कक्षा। ThinkDesk में हर काम यहीं से शुरू होता है।"] },
        { sel: "main [role='button'] || " + tg("tab-activities"), pre: tg("tab-activities"), text: NN("student-2"), au: "student-2", parts: [tg("tab-activities"), "main " + tg("act-chips"), "main " + tg("act-card")] },
        { sel: tg("act-upload") + " || main [role='button'] || " + tg("tab-activities"), pre: tg("tab-activities") + ";;main [role='button']", text: NN("student-3"), au: "student-3", parts: [tg("act-upload"), tg("act-submit"), tg("act-upload")] },
        { sel: tg("bell"), pre: MODAL_CLOSE, text: NN("student-4"), au: "student-4" },
        { sel: tg("doubt-box") + " || main [role='button'] || " + tg("tab-activities"), pre: tg("tab-activities") + ";;main [role='button']", text: NN("student-5"), au: "student-5" },
        { sel: tg("page") + " form || " + tg("tab-leave"), pre: MODAL_CLOSE + ";;" + tg("tab-leave"), text: NN("student-6"), au: "student-6", parts: [tg("lv-dates"), tg("lv-hist")] },
        { sel: tg("tab-help"), pre: tg("tab-help"), text: NN("student-7"), au: "student-7" },
    ],
    teacher: [
        { sel: tg("bars") + " || " + tg("page"), pre: tg("nav-dashboard"), text: ["This is your dashboard. The coloured bars summarise submissions, leaves, doubts and activities of your classes.", "ਇਹ ਤੁਹਾਡਾ ਡੈਸ਼ਬੋਰਡ ਹੈ। ਰੰਗੀਨ ਬਾਰ ਤੁਹਾਡੀਆਂ ਕਲਾਸਾਂ ਦੇ ਜਮ੍ਹਾਂ ਕੰਮ, ਛੁੱਟੀਆਂ, ਸ਼ੱਕ ਅਤੇ ਗਤੀਵਿਧੀਆਂ ਦਾ ਸਾਰ ਦਿੰਦੇ ਹਨ।", "Ye aapka dashboard hai. Rangeen bars aapki classes ke submissions, leaves, doubts aur activities ka saar dete hain.", "यह आपका डैशबोर्ड है। रंगीन बार आपकी कक्षाओं के जमा काम, छुट्टियों, शंकाओं और गतिविधियों का सार देते हैं।"] },
        { sel: tg("f-title") + " || " + tg("new-activity") + " || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-activities") + ";;" + tg("new-activity"), text: NN("teacher-2"), au: "teacher-2", parts: [tg("f-classes"), tg("f-dates"), tg("f-publish")] },
        { sel: "main .grid.items-stretch > :first-child || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-activities"), text: NN("teacher-3"), au: "teacher-3", parts: ["main " + tg("act-count"), "main " + tg("act-title")] },
        { sel: tg("progress") + " || " + tg("sub-activity") + " || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-submissions"), text: NN("teacher-4"), au: "teacher-4", parts: [tg("prog-bar"), "main " + tg("kebab")] },
        { sel: "main " + tg("kebab") + " || " + tg("add-student") + " || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-students"), text: NN("teacher-5"), au: "teacher-5", parts: ["main " + tg("kebab"), tg("bell")] },
        { sel: tg("new-notice") + " || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-notices"), text: NN("teacher-6"), au: "teacher-6" },
        { sel: "main " + tg("kebab") + " || main .grid.items-stretch > :first-child || " + tg("page"), pre: MODAL_CLOSE + ";;" + tg("nav-activities"), text: NN("teacher-7"), au: "teacher-7" },
    ],
    // ----- small tutorials, shown the first time a feature is opened -----
    s_activities: [{ sel: "main [role='button'] || " + tg("page"), text: ["These are the tasks your teacher gave you. Green means submitted, orange means pending. Tap any card to open it.", "ਇਹ ਤੁਹਾਡੇ ਅਧਿਆਪਕ ਵੱਲੋਂ ਦਿੱਤੇ ਕੰਮ ਹਨ। ਹਰਾ ਮਤਲਬ ਜਮ੍ਹਾਂ ਹੋ ਗਿਆ, ਸੰਤਰੀ ਮਤਲਬ ਬਾਕੀ। ਕਿਸੇ ਵੀ ਕਾਰਡ ‘ਤੇ ਟੈਪ ਕਰਕੇ ਖੋਲ੍ਹੋ।", "Ye aapke teacher ke diye kaam hain. Hara matlab jama ho gaya, orange matlab baaki. Kisi bhi card par tap karke kholo.", "ये आपके शिक्षक के दिए काम हैं। हरा मतलब जमा हो गया, नारंगी मतलब बाकी। किसी भी कार्ड पर टैप करके खोलें।"] }],
    s_activity: [
        { sel: tg("act-upload"), text: NN("student-3"), au: "student-3" },
        { sel: tg("act-desc"), text: ["Add a short note about your work if you want. This is optional.", "ਚਾਹੋ ਤਾਂ ਆਪਣੇ ਕੰਮ ਬਾਰੇ ਇੱਕ ਛੋਟਾ ਨੋਟ ਲਿਖੋ। ਇਹ ਜ਼ਰੂਰੀ ਨਹੀਂ।", "Chaho to apne kaam ke baare mein chhota note likho. Ye zaroori nahi hai.", "चाहें तो अपने काम के बारे में छोटा नोट लिखें। यह ज़रूरी नहीं है।"] },
        { sel: tg("act-submit"), text: ["Press Submit. If the activity needs more than one image, add all of them first.", "ਸਬਮਿਟ ਦਬਾਓ। ਜੇ ਗਤੀਵਿਧੀ ਨੂੰ ਇੱਕ ਤੋਂ ਵੱਧ ਤਸਵੀਰਾਂ ਚਾਹੀਦੀਆਂ ਹਨ ਤਾਂ ਪਹਿਲਾਂ ਸਾਰੀਆਂ ਜੋੜੋ।", "Submit dabao. Agar activity ko ek se zyada images chahiye to pehle sabhi jodo.", "सबमिट दबाएँ। अगर गतिविधि में एक से ज़्यादा चित्र चाहिए तो पहले सभी जोड़ें।"] },
    ],
    s_leave: [{ sel: tg("page") + " form || " + tg("page"), text: ["Fill the dates and reason, add a file if needed, then send. Your old applications stay below.", "ਤਾਰੀਖਾਂ ਅਤੇ ਕਾਰਨ ਭਰੋ, ਲੋੜ ਹੋਵੇ ਤਾਂ ਫ਼ਾਈਲ ਜੋੜੋ, ਫਿਰ ਭੇਜੋ। ਪੁਰਾਣੀਆਂ ਅਰਜ਼ੀਆਂ ਹੇਠਾਂ ਰਹਿੰਦੀਆਂ ਹਨ।", "Dates aur reason bharo, zaroorat ho to file jodo, phir bhejo. Purani applications neeche rehti hain.", "तारीखें और कारण भरें, ज़रूरत हो तो फ़ाइल जोड़ें, फिर भेजें। पुरानी अर्ज़ियाँ नीचे रहती हैं।"] }],
    s_notices: [{ sel: tg("page"), text: ["Notices from your teachers appear here. New ones also arrive as notifications.", "ਅਧਿਆਪਕਾਂ ਦੇ ਨੋਟਿਸ ਇੱਥੇ ਦਿਖਦੇ ਹਨ। ਨਵੇਂ ਨੋਟਿਸ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਵਜੋਂ ਵੀ ਆਉਂਦੇ ਹਨ।", "Teachers ke notices yahan dikhte hain. Naye notices notification ke roop mein bhi aate hain.", "शिक्षकों के नोटिस यहाँ दिखते हैं। नए नोटिस सूचना के रूप में भी आते हैं।"] }],
    s_help: [{ sel: tg("page"), text: ["Send a request to the admin: pick a category, write your problem and send. Files cannot be attached here.", "ਐਡਮਿਨ ਨੂੰ ਬੇਨਤੀ ਭੇਜੋ: ਸ਼੍ਰੇਣੀ ਚੁਣੋ, ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ ਅਤੇ ਭੇਜੋ। ਇੱਥੇ ਫ਼ਾਈਲਾਂ ਨਹੀਂ ਜੋੜੀਆਂ ਜਾ ਸਕਦੀਆਂ।", "Admin ko request bhejo: category chuno, apni problem likho aur bhejo. Yahan files attach nahi hoti.", "एडमिन को अनुरोध भेजें: श्रेणी चुनें, अपनी समस्या लिखें और भेजें। यहाँ फ़ाइलें नहीं जोड़ी जा सकतीं।"] }],
    t_activities: [{ sel: tg("new-activity"), text: ["Tap New activity to post work for one or many classes. Each card below shows how many students submitted.", "ਇੱਕ ਜਾਂ ਕਈ ਕਲਾਸਾਂ ਲਈ ਕੰਮ ਪਾਉਣ ਲਈ ਨਵੀਂ ਗਤੀਵਿਧੀ ਦਬਾਓ। ਹੇਠਲੇ ਹਰ ਕਾਰਡ ‘ਤੇ ਦਿਖਦਾ ਹੈ ਕਿ ਕਿੰਨਿਆਂ ਨੇ ਜਮ੍ਹਾਂ ਕੀਤਾ।", "Ek ya kai classes ke liye kaam daalne ko New activity dabao. Neeche har card par dikhta hai kitno ne jama kiya.", "एक या कई कक्षाओं के लिए काम डालने को नई गतिविधि दबाएँ। नीचे हर कार्ड पर दिखता है कितनों ने जमा किया।"] }],
    t_newact: [
        { sel: tg("f-title"), text: ["Write a clear title and the description of the work.", "ਕੰਮ ਦਾ ਸਾਫ਼ ਸਿਰਲੇਖ ਅਤੇ ਵੇਰਵਾ ਲਿਖੋ।", "Kaam ka saaf title aur description likho.", "काम का साफ़ शीर्षक और विवरण लिखें।"] },
        { sel: tg("f-classes"), text: ["Choose which classes get this activity. Each class gets its own copy.", "ਚੁਣੋ ਕਿ ਇਹ ਗਤੀਵਿਧੀ ਕਿਹੜੀਆਂ ਕਲਾਸਾਂ ਨੂੰ ਮਿਲੇ। ਹਰ ਕਲਾਸ ਨੂੰ ਆਪਣੀ ਵੱਖਰੀ ਕਾਪੀ ਮਿਲਦੀ ਹੈ।", "Chuno ye activity kin classes ko milegi. Har class ko apni alag copy milti hai.", "चुनें कि यह गतिविधि किन कक्षाओं को मिलेगी। हर कक्षा को अपनी अलग प्रति मिलती है।"] },
        { sel: tg("f-dates"), text: ["Set the start date and the deadline. Late work is still accepted but marked Late.", "ਸ਼ੁਰੂ ਦੀ ਤਾਰੀਖ਼ ਅਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਚੁਣੋ। ਦੇਰ ਨਾਲ ਕੰਮ ਵੀ ਮਨਜ਼ੂਰ ਹੁੰਦਾ ਹੈ ਪਰ ਲੇਟ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ।", "Start date aur deadline chuno. Late kaam bhi chalta hai par Late likha jaata hai.", "शुरू की तारीख़ और अंतिम तिथि चुनें। देर से काम भी चलता है पर ‘लेट’ लिखा जाता है।"] },
        { sel: tg("f-images"), text: ["Set how many images each student must upload. The student form will ask for exactly this many.", "ਹਰ ਵਿਦਿਆਰਥੀ ਨੂੰ ਕਿੰਨੀਆਂ ਤਸਵੀਰਾਂ ਅੱਪਲੋਡ ਕਰਨੀਆਂ ਹਨ, ਇਹ ਚੁਣੋ। ਵਿਦਿਆਰਥੀ ਦਾ ਫ਼ਾਰਮ ਠੀਕ ਓਨੀਆਂ ਹੀ ਮੰਗੇਗਾ।", "Har student kitni images upload karega ye chuno. Student ka form theek utni hi images maangega.", "हर विद्यार्थी कितने चित्र अपलोड करेगा यह चुनें। विद्यार्थी का फ़ॉर्म ठीक उतने ही चित्र माँगेगा।"] },
        { sel: tg("f-publish"), text: ["Press Publish. Students get a notification straight away.", "ਪਬਲਿਸ਼ ਦਬਾਓ। ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਤੁਰੰਤ ਨੋਟੀਫ਼ਿਕੇਸ਼ਨ ਮਿਲਦੀ ਹੈ।", "Publish dabao. Students ko turant notification milti hai.", "प्रकाशित करें दबाएँ। विद्यार्थियों को तुरंत सूचना मिलती है।"] },
    ],
    t_subs: [{ sel: tg("page"), text: NN("teacher-4"), au: "teacher-4" }],
    t_students: [{ sel: tg("page"), text: NN("teacher-5"), au: "teacher-5" }],
    t_leaves: [{ sel: tg("page"), text: ["Leave applications from your students appear here. Open one to read the reason and the file.", "ਤੁਹਾਡੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀਆਂ ਛੁੱਟੀ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਇੱਥੇ ਆਉਂਦੀਆਂ ਹਨ। ਕਾਰਨ ਅਤੇ ਫ਼ਾਈਲ ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਖੋਲ੍ਹੋ।", "Aapke students ki leave applications yahan aati hain. Reason aur file padhne ke liye ek kholo.", "आपके विद्यार्थियों की छुट्टी की अर्ज़ियाँ यहाँ आती हैं। कारण और फ़ाइल पढ़ने के लिए एक खोलें।"] }],
    t_doubts: [{ sel: tg("page"), text: ["Doubts asked by students appear here. Open one, reply in the thread and change the status when it is solved.", "ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਸ਼ੱਕ ਇੱਥੇ ਆਉਂਦੇ ਹਨ। ਇੱਕ ਖੋਲ੍ਹੋ, ਥ੍ਰੈੱਡ ਵਿੱਚ ਜਵਾਬ ਦਿਓ ਅਤੇ ਹੱਲ ਹੋਣ ‘ਤੇ ਸਥਿਤੀ ਬਦਲੋ।", "Students ke doubts yahan aate hain. Ek kholo, thread mein reply karo aur solve hone par status badlo.", "विद्यार्थियों की शंकाएँ यहाँ आती हैं। एक खोलें, थ्रेड में जवाब दें और हल होने पर स्थिति बदलें।"] }],
    t_notices: [{ sel: tg("page"), text: NN("teacher-6"), au: "teacher-6" }],
    t_help: [{ sel: tg("page"), text: ["Send a request to the admin: pick a category, write your problem and send. Files cannot be attached here.", "ਐਡਮਿਨ ਨੂੰ ਬੇਨਤੀ ਭੇਜੋ: ਸ਼੍ਰੇਣੀ ਚੁਣੋ, ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ ਅਤੇ ਭੇਜੋ। ਇੱਥੇ ਫ਼ਾਈਲਾਂ ਨਹੀਂ ਜੋੜੀਆਂ ਜਾ ਸਕਦੀਆਂ।", "Admin ko request bhejo: category chuno, apni problem likho aur bhejo. Yahan files attach nahi hoti.", "एडमिन को अनुरोध भेजें: श्रेणी चुनें, अपनी समस्या लिखें और भेजें। यहाँ फ़ाइलें नहीं जोड़ी जा सकतीं।"] }],
};
const TUT_COLORS = ["#4f52e1", "#f47b3c", "#10b981", "#ec4899", "#8b5cf6", "#0ea5e9", "#f59e0b"];
const TUT_LI = { en: 0, pa: 1, hi: 2, hd: 3 };
const AUDIO_PACKS = ["pa", "hi"]; // languages that have a bundled recorded voice file: tutorial-audio-<lang>.js
const AUDIO_LOADS = {};
function loadAudioPack(lang) {
    if (!AUDIO_PACKS.includes(lang) || window.TDESK_AUDIO?.[lang])
        return Promise.resolve();
    return (AUDIO_LOADS[lang] ??= new Promise((res) => {
        try {
            const s = document.createElement("script");
            s.src = `tutorial-audio-${lang}.js`;
            s.async = true;
            s.onload = () => res();
            s.onerror = () => res();
            document.head.appendChild(s);
            setTimeout(res, 15000);
        }
        catch {
            res();
        }
    }));
}
const firstVisible = (list) => {
    for (const part of list.split("||").map((x) => x.trim()).filter(Boolean)) {
        let els = [];
        try {
            els = Array.from(document.querySelectorAll(part));
        }
        catch { /* bad selector */ }
        const el = els.find((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; });
        if (el)
            return el;
    }
    return null;
};
const clickFirst = (list) => {
    for (const part of list.split("||").map((x) => x.trim()).filter(Boolean)) {
        try {
            const el = document.querySelector(part);
            if (el) {
                el.click();
                return true;
            }
        }
        catch { /* ignore */ }
    }
    return false;
};
// "a;;b" = click a, wait a moment, then click b (used to switch tab, then open a card)
async function clickSeq(seq, alive) {
    for (const part of seq.split(";;")) {
        if (!alive())
            return;
        clickFirst(part);
        await new Promise((r) => setTimeout(r, 380));
    }
}
// one fixed device voice per language (male when the phone has one), so the voice never changes from step to step
const VOICE_PICK = {};
const MALE_RX = /\b(male|man|hemant|ravi|prabhat|rishi|madhur|neel|aaditya|kabir|rehaan|arjun|rahul|ajit|google.*(en-in|hi-in).*(d|b)\b)/i;
const FEMALE_RX = /(female|woman|kalpana|heera|lekha|swara|neerja|veena|priya|aditi|raveena|shruti|sapna|kajal|aarti|zira|samantha)/i;
function pickVoice(prefix) {
    if (prefix in VOICE_PICK && VOICE_PICK[prefix])
        return VOICE_PICK[prefix];
    const ss = window.speechSynthesis;
    const vs = (ss?.getVoices() ?? []).filter((x) => x.lang.toLowerCase().replace("_", "-").startsWith(prefix));
    if (!vs.length)
        return null;
    const v = vs.find((x) => /\bmale\b/i.test(x.name) && !/female/i.test(x.name)) ?? vs.find((x) => MALE_RX.test(x.name) && !FEMALE_RX.test(x.name)) ?? vs.find((x) => !FEMALE_RX.test(x.name)) ?? vs[0];
    return (VOICE_PICK[prefix] = v);
}
// Plays the recorded voice (same voice every time). If this language has recorded clips but this step has none, it stays silent
// instead of switching to a different (male/female) phone voice. Languages without clips use ONE fixed phone voice.
// onProgress(0..1) drives the live caption and is always time-based, so the text never waits for the voice.
// one audio element for the whole tutorial: unlocked by the first tap/key anywhere, then reused for every clip (phones block sound that starts without a tap)
let TUT_AUDIO = null;
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=";
function unlockAudio() {
    try {
        if (!TUT_AUDIO)
            TUT_AUDIO = new Audio();
        TUT_AUDIO.src = SILENT;
        TUT_AUDIO.volume = 0;
        const p = TUT_AUDIO.play();
        if (p && p.then)
            p.then(() => { if (TUT_AUDIO && TUT_AUDIO.src === SILENT) {
                TUT_AUDIO.pause();
                TUT_AUDIO.volume = 1;
            } }).catch(() => { TUT_AUDIO = null; });
    }
    catch { /* ignore */ }
}
if (typeof window !== "undefined")
    for (const ev of ["pointerdown", "keydown", "touchend"])
        window.addEventListener(ev, function once() { unlockAudio(); for (const e2 of ["pointerdown", "keydown", "touchend"])
            window.removeEventListener(e2, once); }, { passive: true });
function narrate(o) {
    let stopped = false, finished = false, audio = null, iv = null, best = 0;
    const done = () => { if (!stopped && !finished) {
        finished = true;
        if (iv)
            clearInterval(iv);
        o.onProgress(1);
        o.onEnd();
    } };
    const total = Math.max(3200, o.text.length * 62);
    const push = (p) => { if (p > best) {
        best = p;
        o.onProgress(Math.min(1, best));
    } };
    // time-based clock: runs for every kind of narration. A recorded clip or the phone voice can only move it forward.
    const clock = (endsOnItsOwn) => {
        if (iv || stopped)
            return;
        const st = Date.now();
        iv = setInterval(() => {
            const t = (Date.now() - st) / total;
            if (audio && audio.duration && isFinite(audio.duration))
                push(audio.currentTime / audio.duration + 0.03);
            else
                push(endsOnItsOwn ? Math.min(0.96, t) : t);
            if (!endsOnItsOwn && t >= 1)
                done();
        }, 80);
    };
    const speech = () => {
        try {
            const ss = window.speechSynthesis;
            if (!ss || typeof SpeechSynthesisUtterance === "undefined")
                return clock(false);
            const code = { en: "en-IN", pa: "pa-IN", hi: "hi-IN", hd: "hi-IN" }[o.lang] ?? "en-IN";
            const v = pickVoice(code.slice(0, 2));
            if (!v && o.lang !== "en")
                return clock(false);
            const u = new SpeechSynthesisUtterance(o.text);
            u.lang = code;
            if (v)
                u.voice = v;
            u.pitch = 0.85;
            u.rate = 0.95;
            u.onboundary = (e) => { if (typeof e.charIndex === "number")
                push((e.charIndex + 12) / Math.max(1, o.text.length)); };
            u.onend = done;
            u.onerror = (e) => { if (e?.error === "not-allowed")
                o.onBlocked?.(); if (iv)
                clearInterval(iv); iv = null; clock(false); };
            ss.cancel();
            ss.speak(u);
            clock(true);
        }
        catch {
            clock(false);
        }
    };
    if (!o.voice)
        clock(false);
    else
        loadAudioPack(o.lang).then(() => {
            if (stopped)
                return;
            const pack = window.TDESK_AUDIO?.[o.lang];
            const src = o.key ? pack?.[o.key] : null;
            if (!src)
                return AUDIO_PACKS.includes(o.lang) ? clock(false) : speech();
            try {
                audio = TUT_AUDIO ?? (TUT_AUDIO = new Audio());
                audio.volume = 1;
                audio.onended = done;
                audio.onerror = () => { audio = null; clock(false); };
                audio.src = src;
                clock(true);
                audio.play().catch((er) => { audio = null; if (er && er.name === "NotAllowedError")
                    o.onBlocked?.(); if (iv)
                    clearInterval(iv); iv = null; clock(false); });
            }
            catch {
                audio = null;
                clock(false);
            }
        });
    return () => {
        stopped = true;
        if (iv)
            clearInterval(iv);
        try {
            if (audio) {
                audio.onended = null;
                audio.pause();
            }
        }
        catch { /* ignore */ }
        try {
            window.speechSynthesis?.cancel();
        }
        catch { /* ignore */ }
    };
}
// is the target really on top at this moment (not hidden under an open menu or pop-up)?
function onTop(el, r) {
    const pts = [[0.5, 0.5], [0.15, 0.2], [0.85, 0.2], [0.15, 0.8], [0.85, 0.8]];
    let seen = 0, tested = 0;
    for (const [fx, fy] of pts) {
        const x = r.left + r.width * fx, y = r.top + r.height * fy;
        if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight)
            continue;
        tested++;
        const top = document.elementFromPoint(x, y);
        if (top && (top === el || el.contains(top)))
            seen++;
    }
    return tested === 0 ? true : seen >= Math.ceil(tested / 2);
}
function Coach({ tid, onClose }) {
    const { t, lang } = useT();
    const steps = TUTS[tid] ?? [];
    const li = TUT_LI[lang] ?? 2;
    const [i, setI] = useState(0), [playing, setPlaying] = useState(true), [pg, setPg] = useState({ i: 0, p: 0 }), [rect, setRect] = useState(null), [fin, setFin] = useState(false), [vis, setVis] = useState(true);
    const [voice, setVoice] = useState(() => { try {
        return localStorage.getItem("tdesk_voice") !== "off";
    }
    catch {
        return true;
    } });
    const step = steps[i];
    const prog = pg.i === i ? pg.p : 0;
    const text = step?.text[li] ?? "";
    const opened = useRef(false);
    const partRef = useRef(0);
    const [blocked, setBlocked] = useState(false), [kick, setKick] = useState(0);
    useEffect(() => {
        if (!blocked)
            return;
        const h = () => { setBlocked(false); setKick((k) => k + 1); };
        window.addEventListener("pointerdown", h, { once: true });
        return () => window.removeEventListener("pointerdown", h);
    }, [blocked]);
    useEffect(() => {
        if (!step)
            return;
        let dead = false, tries = 0, raf = 0, last = "";
        setRect(null);
        setVis(true);
        const alive = () => !dead;
        // the outline follows the sentence that is being spoken: step.parts[k] is the exact button/field for sentence k
        const selNow = () => { const q = step.parts?.[partRef.current]; return q ? q + " || " + step.sel : step.sel; };
        const loc = () => {
            if (dead)
                return;
            let el = firstVisible(selNow());
            let lastSel = selNow();
            if (el) {
                try {
                    el.scrollIntoView({ block: "center", behavior: "smooth" });
                }
                catch { /* ignore */ }
                // follow the element every frame (scrolling, animations, layout changes) and hide the outline while something covers it
                const tick = () => {
                    if (dead)
                        return;
                    const sn = selNow();
                    if (!el.isConnected || sn !== lastSel) {
                        const again = firstVisible(sn);
                        if (again && again !== el) {
                            el = again;
                            lastSel = sn;
                            try {
                                el.scrollIntoView({ block: "nearest", behavior: "smooth" });
                            }
                            catch { /* ignore */ }
                        }
                        else if (sn !== lastSel)
                            lastSel = sn;
                    }
                    const r = el.getBoundingClientRect();
                    const key = `${Math.round(r.left)}|${Math.round(r.top)}|${Math.round(r.width)}|${Math.round(r.height)}`;
                    if (key !== last) {
                        last = key;
                        setRect(r);
                    }
                    const v = r.width > 2 && r.height > 2 && onTop(el, r);
                    setVis((o) => (o === v ? o : v));
                    raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
                return;
            }
            if (++tries < 24)
                setTimeout(loc, 150);
        };
        let st;
        if (step.pre) {
            if (/z-50/.test(step.sel + (step.pre ?? "")) || step.sel.includes("act-") || step.sel.includes("doubt-box") || (step.pre ?? "").includes("role='button'") || (step.pre ?? "").includes("new-activity"))
                opened.current = true;
            clickSeq(step.pre, alive).then(() => { st = setTimeout(loc, 120); });
        }
        else
            st = setTimeout(loc, 30);
        return () => { dead = true; clearTimeout(st); cancelAnimationFrame(raf); };
    }, [i, tid]);
    useEffect(() => {
        const setProg = (p) => setPg({ i, p });
        setProg(0);
        if (!playing || !step)
            return;
        let adv;
        const stop = narrate({ text, lang, key: step.au, voice, idx: i, onBlocked: () => setBlocked(true), onProgress: setProg, onEnd: () => { setProg(1); adv = setTimeout(() => { if (i < steps.length - 1)
                setI(i + 1);
            else {
                setPlaying(false);
                setFin(true);
            } }, 1400); } });
        return () => { stop(); if (adv)
            clearTimeout(adv); };
    }, [i, playing, voice, lang, tid, kick]);
    // leaving the tutorial: stop the voice and close any pop-up the tutorial opened itself
    useEffect(() => () => { try {
        window.speechSynthesis?.cancel();
    }
    catch { /* ignore */ } if (opened.current)
        clickFirst(MODAL_CLOSE); }, []);
    if (!step)
        return null;
    const toggleVoice = () => { const v = !voice; setVoice(v); try {
        localStorage.setItem("tdesk_voice", v ? "on" : "off");
    }
    catch { /* ignore */ } };
    const go = (n) => { setFin(false); setI(Math.max(0, Math.min(steps.length - 1, n))); };
    const c = TUT_COLORS[i % TUT_COLORS.length];
    const words = text.split(" ");
    partRef.current = step.parts?.length ? sentIdx(text, prog, step.parts.length) : 0;
    const nw = prog >= 1 ? words.length : Math.max(1, Math.ceil(prog * words.length));
    const shown = words.slice(0, nw).join(" ");
    const low = !!rect && rect.top + rect.height / 2 > window.innerHeight / 2;
    return (_jsxs("div", { "data-testid": "coach", "data-part": partRef.current, className: "pointer-events-none fixed inset-0 z-[90]", children: [rect && (_jsx("div", { "data-testid": "coach-outline", "data-visible": vis ? "1" : "0", className: "td-glow absolute rounded-xl border-[3px] transition-[opacity,left,top,width,height] duration-200", style: { left: rect.left - 5, top: rect.top - 5, width: rect.width + 10, height: rect.height + 10, borderColor: c, opacity: vis ? 1 : 0, ["--c"]: c }, children: _jsx("span", { "data-testid": "coach-num", style: { background: c }, className: "absolute -left-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white shadow-lg", children: i + 1 }) })), _jsxs("div", { role: "dialog", "aria-label": t("tut_title"), className: `td-up pointer-events-auto absolute inset-x-3 mx-auto max-w-xs ${low ? "top-2" : "bottom-2"} rounded-xl bg-white/95 p-2.5 shadow-xl ring-2 md:inset-x-auto md:right-4 md:mx-0 md:w-64`, style: { ["--tw-ring-color"]: c }, children: [_jsxs("div", { className: "mb-1 flex items-center justify-between gap-2", children: [_jsxs("p", { className: "truncate text-[11px] font-semibold text-slate-500", children: [t("tut_title"), " \u00B7 ", i + 1, "/", steps.length] }), _jsxs("button", { type: "button", "data-testid": "tut-close", onClick: onClose, className: "shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-slate-500 hover:bg-slate-100", children: [t("tut_skip"), " \u2715"] })] }), blocked && voice && _jsxs("button", { type: "button", "data-testid": "tut-tap", onClick: () => { setBlocked(false); setKick((k) => k + 1); }, className: "mb-1 w-full rounded-md bg-orange-50 px-2 py-1 text-[11px] font-semibold text-[#f47b3c] ring-1 ring-orange-200", children: ["\uD83D\uDD0A ", t("tut_tap")] }), _jsxs("p", { "data-testid": "tut-text", "data-full": text, className: "min-h-[2.4rem] text-[13px] leading-snug text-[#1a213e]", children: [shown, _jsx("span", { className: "td-caret" })] }), _jsx("div", { className: "mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100", children: _jsx("div", { className: "h-full rounded-full", style: { width: `${Math.round(prog * 100)}%`, background: c } }) }), _jsxs("div", { className: "mt-2 flex items-center justify-between gap-1", children: [_jsx("button", { type: "button", "data-testid": "tut-prev", onClick: () => go(i - 1), disabled: i === 0, className: "rounded-md px-2 py-1 text-xs font-semibold text-[#4f52e1] ring-1 ring-indigo-200 disabled:opacity-40", children: "\u2039" }), _jsx("button", { type: "button", "data-testid": "tut-voice", onClick: toggleVoice, "aria-pressed": voice, className: `rounded-md px-2 py-1 text-xs font-semibold ring-1 ${voice ? "bg-orange-50 text-[#f47b3c] ring-orange-200" : "bg-slate-100 text-slate-500 ring-slate-200"}`, children: voice ? "🔊" : "🔇" }), _jsx("button", { type: "button", "data-testid": "tut-play", onClick: () => { if (fin) {
                                    go(0);
                                    setPlaying(true);
                                }
                                else
                                    setPlaying((p) => !p); }, className: "rounded-md bg-[#4f52e1] px-2.5 py-1 text-xs font-semibold text-white", children: playing ? "⏸" : "▶" }), i < steps.length - 1
                                ? _jsx("button", { type: "button", "data-testid": "tut-next", onClick: () => go(i + 1), className: "rounded-md px-2 py-1 text-xs font-semibold text-[#4f52e1] ring-1 ring-indigo-200", children: "\u203A" })
                                : _jsx("button", { type: "button", "data-testid": "tut-done", onClick: onClose, className: "rounded-md bg-[#f47b3c] px-2.5 py-1 text-xs font-semibold text-white", children: t("tut_done") })] })] })] }));
}
const TutCtx = createContext({ start: () => { }, micro: () => { } });
const useTut = () => useContext(TutCtx);
const tutOff = () => { try {
    return localStorage.getItem("tdesk_tut_off") === "1";
}
catch {
    return false;
} };
// holds the one tutorial that may be open at a time; main = the full tutorial that starts by itself on a user's first login
function TutProvider({ uid, main, ready, children }) {
    const [active, setActive] = useState(null);
    const aRef = useRef(null);
    aRef.current = active;
    const rRef = useRef(ready);
    rRef.current = ready;
    const closedAt = useRef(0);
    const key = (tid) => `tdesk_seen_${uid}_${tid}`;
    const seen = (tid) => { try {
        return localStorage.getItem(key(tid)) === "1";
    }
    catch {
        return false;
    } };
    const mark = (tid) => { try {
        localStorage.setItem(key(tid), "1");
    }
    catch { /* ignore */ } };
    const start = useCallback((tid) => setActive(tid), []);
    const micro = useCallback((tid) => {
        if (tutOff() || !rRef.current || seen(tid))
            return;
        if (aRef.current || Date.now() - closedAt.current < 2500) {
            mark(tid);
            return;
        } // just covered by the bigger tutorial
        mark(tid);
        setActive(tid);
    }, [uid]);
    useEffect(() => {
        if (!main || !ready || tutOff() || seen(main))
            return;
        const x = setTimeout(() => { if (!aRef.current && !seen(main)) {
            mark(main);
            setActive(main);
        } }, 1300);
        return () => clearTimeout(x);
    }, [ready, main, uid]);
    return _jsxs(TutCtx.Provider, { value: { start, micro }, children: [children, active && _jsx(Coach, { tid: active, onClose: () => { mark(active); if (active === main)
                    closedAt.current = Date.now(); setActive(null); } }, active)] });
}
function Micro({ id, delay = 1900 }) {
    const { micro } = useTut();
    useEffect(() => { const x = setTimeout(() => micro(id), delay); return () => clearTimeout(x); }, [id]);
    return null;
}
// ---------- v11: ask for browser notifications (keeps asking until the user decides) ----------
function NotifyGate() {
    const { t } = useT();
    const [perm, setPerm] = useState(notifyPerm()), [hide, setHide] = useState(false);
    useEffect(() => {
        if (perm !== "default")
            return;
        const onTap = async () => { setPerm(await askNotify()); };
        document.addEventListener("pointerdown", onTap, { once: true, capture: true });
        return () => document.removeEventListener("pointerdown", onTap, { capture: true });
    }, [perm]);
    if (perm === "granted" || perm === "unsupported" || hide)
        return null;
    return (_jsxs("div", { "data-testid": "notif-bar", className: "mx-auto flex max-w-6xl items-center gap-2 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-900", children: [_jsx(Bell, { className: "h-4 w-4 shrink-0" }), _jsx("span", { className: "min-w-0 flex-1", children: perm === "denied" ? t("notif_how") : t("allow_notif") }), perm === "default" && _jsx("button", { type: "button", "data-testid": "notif-allow", onClick: async () => setPerm(await askNotify()), className: "shrink-0 rounded-lg bg-[#f47b3c] px-3 py-1 font-semibold text-white", children: t("allow_btn") }), _jsx("button", { type: "button", "aria-label": "close", onClick: () => setHide(true), className: "shrink-0 px-1 text-amber-700", children: "\u2715" })] }));
}
// ---------- v11: privacy policy + terms (admin writes them, users must accept) ----------
function LegalGate({ role, onCleared, onLogout }) {
    const { t } = useT();
    const [data, setData] = useState(null), [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    useEffect(() => {
        let dead = false;
        api("legal_get", {}, role).then((r) => { if (!dead) {
            if (r.pending?.length)
                setData(r);
            else
                onCleared();
        } }).catch(() => { if (!dead)
            onCleared(); });
        return () => { dead = true; };
    }, []);
    if (!data)
        return null;
    const accept = async () => {
        setBusy(true);
        setErr("");
        try {
            await api("legal_accept", {}, role);
            onCleared();
            setData(null);
        }
        catch (x) {
            setErr(x.message);
            setBusy(false);
        }
    };
    const docs = data.docs ?? [];
    const hasT = docs.some((d) => d.kind === "terms"), hasP = docs.some((d) => d.kind === "privacy");
    const link = (txt) => _jsx("button", { type: "button", "data-testid": "legal-open", onClick: () => setOpen(true), className: "rounded bg-yellow-200 px-1 font-semibold text-[#4f52e1] underline decoration-2 underline-offset-2", children: txt });
    return (_jsxs("div", { "data-testid": "legal-gate", className: "fixed inset-0 z-[95] flex items-center justify-center bg-slate-900/80 p-4", children: [_jsxs("div", { className: "td-pop w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl", children: [_jsxs("div", { className: "mb-3 flex items-center gap-3", children: [_jsx(Mascot, { className: "h-10 w-10" }), _jsx("h2", { className: "text-lg font-bold text-[#1a213e]", children: t("legal_title") })] }), _jsxs("label", { className: "flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700", children: [_jsx("input", { type: "checkbox", "data-testid": "legal-check", checked: false, onChange: () => setOpen(true), className: "mt-1 h-5 w-5 shrink-0" }), _jsxs("span", { children: [t("legal_agree_pre"), hasT && link(t("legal_terms")), hasT && hasP && ` ${t("legal_and")} `, hasP && link(t("legal_privacy")), "."] })] }), _jsx("p", { className: "mt-2 text-xs text-slate-500", children: t("legal_hint") }), _jsx("button", { type: "button", onClick: onLogout, className: "mt-4 text-xs font-medium text-slate-500 underline", children: t("logout") })] }), open && (_jsx("div", { "data-testid": "legal-popup", role: "dialog", className: "fixed inset-0 z-[96] flex items-center justify-center bg-slate-900/60 p-2 sm:p-6", children: _jsxs("div", { className: "flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl", children: [_jsxs("div", { className: "flex items-center justify-between gap-3 bg-gradient-to-r from-[#4f52e1] to-[#6b6ff0] px-5 py-3 text-white", children: [_jsx("h3", { className: "font-semibold", children: t("legal_popup_title") }), _jsx("button", { type: "button", "aria-label": "close", onClick: () => setOpen(false), className: "rounded-full px-2 py-0.5 hover:bg-white/20", children: "\u2715" })] }), _jsx("div", { className: "flex-1 space-y-6 overflow-y-auto p-5", children: docs.map((d) => (_jsxs("section", { children: [_jsx("h4", { className: "mb-2 text-base font-bold text-[#1a213e]", children: d.title }), _jsx("p", { className: "whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700", children: d.body })] }, d.id))) }), _jsxs("div", { className: "border-t border-slate-200 bg-slate-50 p-4", children: [_jsxs("label", { className: "flex cursor-pointer items-center gap-3 text-sm font-semibold text-[#1a213e]", children: [_jsx("input", { type: "checkbox", "data-testid": "legal-agree", disabled: busy, checked: busy, onChange: (e) => { if (e.target.checked)
                                                accept(); }, className: "h-6 w-6" }), t("legal_checkbox")] }), err && _jsx("p", { className: "mt-2 text-xs text-red-600", children: err })] })] }) }))] }));
}
const TPL_TERMS = `TERMS AND CONDITIONS - [School Name]

1. Who may use ThinkDesk
ThinkDesk is for the students, teachers and staff of [School Name]. Keep your login details private and do not share your password.

2. Your work
Upload only your own work. Do not upload anything that is rude, unsafe or copied from others.

3. Behaviour
Use Doubts, Notices and Help only for school matters. Be polite. The school may remove content or disable an account that breaks these rules.

4. Leave and activities
Leave applications and activity submissions must be true. Late work is marked as Late.

5. Changes
The school may update these terms. You will be asked to accept the new version.

Contact: [email / phone]`;
const TPL_PRIVACY = `PRIVACY POLICY - [School Name]

1. What we keep
Name, class, roll number, e-Punjab ID, mobile number, photo (if added), your submissions, leave applications, doubts and help requests.

2. Why we keep it
Only to run school activities, attendance-related leave, communication between students and teachers, and support.

3. Who can see it
Your teachers, the school admin and the ThinkDesk admin. We do not sell or share your data with advertisers.

4. Files
Screenshots and files are stored privately and are shown only through short-lived secure links.

5. Your rights
Ask your teacher or the admin to correct or remove your data.

6. Changes
If this policy changes you will be asked to read and accept it again.

Contact: [email / phone]`;
const dlText = (name, text) => { try {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
catch { /* ignore */ } };
function PolicyEditor({ doc, classes, onClose, onSaved }) {
    const { t } = useT();
    const [f, setF] = useState({ audience: doc.audience ?? "student", kind: doc.kind ?? "terms", class_id: doc.class_id ?? "", title: doc.title ?? "", body: doc.body ?? "" });
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const tpl = f.kind === "terms" ? TPL_TERMS : TPL_PRIVACY;
    const pickFile = (file) => {
        if (!file)
            return;
        if (file.size > 300 * 1024)
            return setErr(t("pol_file_big"));
        if (!/\.(txt|md)$/i.test(file.name) && !file.type.startsWith("text/"))
            return setErr(t("pol_file_type"));
        const r = new FileReader();
        r.onload = () => { setF((x) => ({ ...x, body: String(r.result ?? "") })); setErr(""); };
        r.readAsText(file);
    };
    const save = async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
            await api("legal_save", { ...f, class_id: f.audience === "student" && f.class_id ? f.class_id : null });
            notify(t("saved"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: doc.id ? t("edit") : t("pol_add"), onClose: onClose, wide: true, children: _jsxs("form", { onSubmit: save, className: "space-y-4", children: [_jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [_jsx(Field, { label: t("pol_audience"), children: _jsxs("select", { "data-testid": "pol-audience", className: inp, value: f.audience, onChange: (e) => setF({ ...f, audience: e.target.value, class_id: "" }), children: [_jsx("option", { value: "student", children: t("aud_student") }), _jsx("option", { value: "teacher", children: t("aud_teacher") })] }) }), _jsx(Field, { label: t("pol_type"), children: _jsxs("select", { "data-testid": "pol-kind", className: inp, value: f.kind, onChange: (e) => setF({ ...f, kind: e.target.value }), children: [_jsx("option", { value: "terms", children: t("legal_terms") }), _jsx("option", { value: "privacy", children: t("legal_privacy") })] }) }), f.audience === "student" && _jsx(Field, { label: t("pol_scope"), children: _jsxs("select", { "data-testid": "pol-scope", className: inp, value: f.class_id, onChange: (e) => setF({ ...f, class_id: e.target.value }), children: [_jsx("option", { value: "", children: t("pol_all") }), classes.map((c) => _jsx("option", { value: c.id, children: classLabel(c, true) }, c.id))] }) })] }), _jsx(Field, { label: t("title"), children: _jsx("input", { "data-testid": "pol-title", className: inp, value: f.title, maxLength: 150, minLength: 2, required: true, onChange: (e) => setF({ ...f, title: e.target.value }) }) }), _jsx(Field, { label: t("pol_text"), children: _jsx("textarea", { "data-testid": "pol-body", className: inp, rows: 12, value: f.body, maxLength: 60000, required: true, minLength: 10, onChange: (e) => setF({ ...f, body: e.target.value }) }) }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [_jsx(Btn, { type: "button", variant: "ghost", onClick: () => setF({ ...f, body: tpl, title: f.title || (f.kind === "terms" ? "Terms and Conditions" : "Privacy Policy") }), children: t("pol_tpl_ins") }), _jsxs(Btn, { type: "button", variant: "ghost", onClick: () => dlText(f.kind === "terms" ? "terms-template.txt" : "privacy-template.txt", tpl), children: [_jsx(Download, { className: "h-4 w-4" }), t("pol_tpl_dl")] }), _jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-medium text-indigo-900 ring-1 ring-slate-300", children: [_jsx(Upload, { className: "h-4 w-4" }), t("pol_upload"), _jsx("input", { "data-testid": "pol-file", type: "file", accept: ".txt,.md,text/plain", className: "hidden", onChange: (e) => { pickFile(e.target.files?.[0] ?? null); e.target.value = ""; } })] })] }), _jsx("p", { className: "rounded-xl bg-amber-50 p-3 text-xs text-amber-800", children: t("pol_note") }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", "data-testid": "pol-save", children: t("save") })] }) }));
}
function PoliciesPage() {
    const { t } = useT();
    const { classes } = useScope();
    const { data, loading, err, reload } = useLoad(() => api("legal_list"), []);
    const [edit, setEdit] = useState(null), [del, setDel] = useState(null);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = data?.docs ?? [];
    return (_jsxs(_Fragment, { children: [_jsxs("div", { "data-tut": "page", className: "space-y-4", children: [_jsxs(Btn, { "data-testid": "pol-new", onClick: () => setEdit({}), children: [_jsx(Plus, { className: "h-4 w-4" }), t("pol_add")] }), _jsx("p", { className: "text-sm text-slate-600", children: t("pol_intro") }), !list.length ? _jsx(Empty, { text: t("pol_none") }) : (_jsx("div", { className: "grid gap-3 md:grid-cols-2", children: list.map((d) => (_jsxs(Card, { className: "td-up", children: [_jsxs("div", { className: "mb-2 flex items-start justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: d.audience === "student" ? "blue" : "amber", children: t(d.audience === "student" ? "aud_student" : "aud_teacher") }), _jsx(Chip, { tone: "slate", children: t(d.kind === "terms" ? "legal_terms" : "legal_privacy") })] }), _jsx(Kebab, { items: [{ label: t("edit"), onClick: () => setEdit(d) }, { label: t("delete"), danger: true, onClick: () => setDel(d) }] })] }), _jsx("p", { className: "font-semibold text-[#1a213e]", children: d.title }), _jsxs("p", { className: "text-xs text-slate-500", children: [d.class_label ?? t("pol_all"), " \u00B7 ", t("pol_version"), " ", d.version, " \u00B7 ", fmtDT(d.updated_at)] }), _jsx("p", { className: "mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm text-slate-600", children: d.body })] }, d.id))) }))] }), edit && _jsx(PolicyEditor, { doc: edit, classes: classes, onClose: () => setEdit(null), onSaved: () => { setEdit(null); reload(); } }), del && _jsx(PolicyDelete, { doc: del, onClose: () => setDel(null), onDone: () => { setDel(null); reload(); } })] }));
}
function PolicyDelete({ doc, onClose, onDone }) {
    const { t } = useT();
    const [pw, setPw] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => { e.preventDefault(); setErr(""); setBusy(true); try {
        await api("legal_delete", { id: doc.id, password: pw });
        notify(t("deleted"));
        onDone();
    }
    catch (x) {
        setErr(x.message);
    }
    finally {
        setBusy(false);
    } };
    return (_jsx(Modal, { title: t("delete_title"), onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx("div", { className: "rounded-xl bg-red-50 p-3 text-sm text-red-800", children: _jsx("p", { className: "font-semibold", children: doc.title }) }), _jsx(Field, { label: t("admin_pw"), children: _jsx("input", { type: "password", autoComplete: "current-password", className: inp, value: pw, onChange: (e) => setPw(e.target.value), required: true }) }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex gap-3", children: [_jsxs(Btn, { type: "submit", variant: "danger", busy: busy, className: "flex-1", children: [_jsx(Trash2, { className: "h-4 w-4" }), t("delete_forever")] }), _jsx(Btn, { type: "button", variant: "ghost", onClick: onClose, children: t("cancel") })] })] }) }));
}
function ContactCard() {
    const { t } = useT();
    return (_jsxs(Card, { className: "overflow-hidden !p-0", children: [_jsxs("div", { className: "flex items-center gap-3 bg-gradient-to-r from-[#4f52e1] to-[#6b6ff0] px-4 py-3 text-white", children: [_jsx("div", { className: "rounded-xl bg-white p-1", children: _jsx(Mascot, { className: "h-9 w-9" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "text-base font-bold leading-tight", children: BRAND.name }), _jsx("p", { className: "text-xs text-indigo-100", children: BRAND.tagline })] })] }), _jsxs("div", { className: "space-y-3 p-4", children: [_jsx("p", { className: "text-sm font-semibold text-[#1a213e]", children: t("contact_title") }), _jsx("div", { className: "flex flex-wrap items-center gap-4", children: _jsxs("div", { className: "min-w-0 flex-1 space-y-2 text-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs text-slate-500", children: t("created_by") }), _jsx("p", { className: "font-semibold text-[#1a213e]", children: BRAND.creator })] }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-slate-500", children: t("email_lbl") }), _jsx("a", { href: `mailto:${BRAND.email}`, className: "break-all font-semibold text-[#4f52e1] underline", children: BRAND.email })] })] }) })] })] }));
}
const CFG = (window.APP_CONFIG ?? {});
const API = CFG.API_URL;
const APIKEY = CFG.ANON_KEY || undefined;
const TOKEN_KEY = { student: "sp_student", staff: "sp_staff" };
// everyone stays signed in (on this browser) until they press Logout
const tokenStore = (_r) => localStorage;
const trL = (k) => { let l = "hi"; try {
    l = localStorage.getItem("sp_lang") || "hi";
}
catch { /* ignore */ } return DICT[l]?.[k] || DICT.en[k] || k; };
class ApiError extends Error {
    code;
    constructor(m, code) { super(m); this.code = code; }
}
async function api(action, data = {}, role = "staff") {
    const token = tokenStore(role).getItem(TOKEN_KEY[role]);
    let res;
    try {
        res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(token ? { "x-session": token } : {}) },
            body: JSON.stringify({ action, ...data }),
        });
    }
    catch {
        throw new ApiError(trL("err_network"), "NETWORK");
    }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) {
        if (j.code === "UNAUTHENTICATED" && token) {
            tokenStore(role).removeItem(TOKEN_KEY[role]);
            location.reload();
        }
        const km = { INVALID: "err_invalid", RATE_LIMIT: "err_rate", BAD_PASSWORD: "err_bad_pw", FORBIDDEN: "err_forbidden", NOT_FOUND: "err_notfound", MUST_CHANGE_PASSWORD: "err_mustchange", SCHOOL_OFF: "err_school_off", DB_ERROR: "err_server", SERVER: "err_server" };
        throw new ApiError(km[j.code] ? trL(km[j.code]) : j.error || trL("err_server"), j.code || "ERROR");
    }
    return j;
}
const IMG = ["image/jpeg", "image/png", "image/webp"];
const IMG_PDF = [...IMG, "application/pdf"];
const REF_TYPES = [...IMG_PDF, "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
function checkFile(f, types, maxMB) {
    if (!types.includes(f.type))
        return trL("file_type_bad");
    if (f.size > maxMB * 1024 * 1024)
        return trL("file_big").replace("{n}", String(maxMB));
    return null;
}
// some phones give screenshots an empty MIME type: work it out from the file extension
const EXT_TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", pdf: "application/pdf", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
function fixType(f) {
    if (!f || f.type)
        return f;
    const t = EXT_TYPES[(f.name.split(".").pop() || "").toLowerCase()];
    return t ? new File([f], f.name, { type: t }) : f;
}
function uploadFile(kind, file, name, role, onProgress) {
    return api("upload_url", { kind, filename: name, size: file.size, type: file.type }, role).then(({ path, signedUrl }) => new Promise((resolve, reject) => {
        const fd = new FormData();
        fd.append("cacheControl", "3600");
        fd.append("", file);
        const x = new XMLHttpRequest();
        x.open("PUT", signedUrl);
        if (APIKEY)
            x.setRequestHeader("apikey", APIKEY);
        x.upload.onprogress = (e) => { if (e.lengthComputable)
            onProgress(Math.round((e.loaded / e.total) * 100)); };
        x.onload = () => (x.status < 300 ? resolve(path) : reject(new ApiError("Upload failed. Please try again.", "UPLOAD")));
        x.onerror = () => reject(new ApiError("Upload failed. Check your internet.", "UPLOAD"));
        x.send(fd);
    }));
}
async function shrink(file, max = 400, q = 0.8) {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * s);
    c.height = Math.round(bmp.height * s);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("x"))), "image/jpeg", q));
}
const fmtDT = (s) => s ? new Date(s).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST" : "";
const fmtD = (s) => s ? (s.length === 10 ? new Date(s + "T00:00:00").toLocaleDateString("en-IN", { dateStyle: "medium" }) : new Date(s).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium" })) : "";
const toLocalInput = (iso) => {
    if (!iso)
        return "";
    return new Date(iso).toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" }).slice(0, 16).replace(" ", "T");
};
const safeName = (s) => s.replace(/[^\p{L}\p{N}._-]+/gu, "_").slice(0, 80);
const extOf = (p) => (p.split(".").pop() || "jpg").toLowerCase();
async function saveAs(url, name) {
    try {
        const b = await (await fetch(url)).blob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b);
        a.download = name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    catch {
        window.open(url, "_blank");
    }
}
const notify = (msg, type = "ok") => window.dispatchEvent(new CustomEvent("toast", { detail: { msg, type } }));
// minimal ZIP (store, no compression) so no extra library is needed
const CRC = (() => {
    const t = [];
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++)
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        t[n] = c >>> 0;
    }
    return t;
})();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++)
    c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function makeZip(files) {
    const parts = [], central = [];
    let offset = 0, cdSize = 0;
    const now = new Date();
    const dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
    const dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xffff;
    for (const f of files) {
        const name = new TextEncoder().encode(f.name), crc = crc32(f.data);
        const lh = new DataView(new ArrayBuffer(30));
        lh.setUint32(0, 0x04034b50, true);
        lh.setUint16(4, 20, true);
        lh.setUint16(6, 0x0800, true);
        lh.setUint16(10, dt, true);
        lh.setUint16(12, dd, true);
        lh.setUint32(14, crc, true);
        lh.setUint32(18, f.data.length, true);
        lh.setUint32(22, f.data.length, true);
        lh.setUint16(26, name.length, true);
        parts.push(lh, name, f.data);
        const ch = new DataView(new ArrayBuffer(46));
        ch.setUint32(0, 0x02014b50, true);
        ch.setUint16(4, 20, true);
        ch.setUint16(6, 20, true);
        ch.setUint16(8, 0x0800, true);
        ch.setUint16(12, dt, true);
        ch.setUint16(14, dd, true);
        ch.setUint32(16, crc, true);
        ch.setUint32(20, f.data.length, true);
        ch.setUint32(24, f.data.length, true);
        ch.setUint16(28, name.length, true);
        ch.setUint32(42, offset, true);
        central.push(ch, name);
        offset += 30 + name.length + f.data.length;
        cdSize += 46 + name.length;
    }
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end], { type: "application/zip" });
}
function parseCSV(text) {
    const rows = [];
    let row = [], cur = "", q = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (q) {
            if (c === '"') {
                if (text[i + 1] === '"') {
                    cur += '"';
                    i++;
                }
                else
                    q = false;
            }
            else
                cur += c;
        }
        else if (c === '"')
            q = true;
        else if (c === ",") {
            row.push(cur);
            cur = "";
        }
        else if (c === "\n" || c === "\r") {
            if (c === "\r" && text[i + 1] === "\n")
                i++;
            row.push(cur);
            cur = "";
            if (row.some((x) => x.trim()))
                rows.push(row);
            row = [];
        }
        else
            cur += c;
    }
    row.push(cur);
    if (row.some((x) => x.trim()))
        rows.push(row);
    return rows;
}
function useLoad(fn, deps) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const run = useCallback(() => {
        setLoading(true);
        fn().then((d) => { setData(d); setErr(""); }).catch((e) => setErr(e.message)).finally(() => setLoading(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
    useEffect(() => { run(); }, [run]);
    return { data, loading, err, reload: run };
}
/* ================================ UI kit ================================ */
const inp = "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100";
function Btn({ variant = "primary", busy, className = "", children, disabled, ...p }) {
    const v = { primary: "bg-[#4f52e1] text-white hover:bg-[#4144c9]", ghost: "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50", danger: "bg-red-600 text-white hover:bg-red-700" }[variant];
    return (_jsxs("button", { ...p, disabled: disabled || busy, className: `inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition disabled:opacity-50 ${v} ${className}`, children: [busy && _jsx(Loader2, { className: "h-4 w-4 animate-spin" }), children] }));
}
function Field({ label, hint, children }) {
    return (_jsxs("label", { className: "block", children: [_jsx("span", { className: "mb-1 block text-sm font-medium text-slate-700", children: label }), children, hint && _jsx("span", { className: "mt-1 block text-xs text-slate-500", children: hint })] }));
}
const Card = ({ children, className = "" }) => (_jsx("div", { className: `rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`, children: children }));
const Spinner = () => (_jsx("div", { className: "flex justify-center py-12 text-indigo-900", children: _jsx(Loader2, { className: "h-7 w-7 animate-spin" }) }));
const Empty = ({ text }) => (_jsx("div", { className: "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500", children: text }));
function ErrorBox({ msg, retry }) {
    const { t } = useT();
    return (_jsxs("div", { className: "rounded-2xl bg-red-50 p-4 text-sm text-red-700", children: [msg, retry && _jsx("button", { onClick: retry, className: "ml-3 font-semibold underline", children: t("retry") })] }));
}
function Chip({ tone, children }) {
    const c = { green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", slate: "bg-slate-100 text-slate-600", blue: "bg-indigo-50 text-indigo-800", red: "bg-red-50 text-red-700" }[tone];
    return _jsx("span", { className: `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${c}`, children: children });
}
function Avatar({ url, name, size = 40 }) {
    return url
        ? _jsx("img", { src: url, alt: "", style: { width: size, height: size }, className: "shrink-0 rounded-full bg-slate-100 object-cover" })
        : _jsx("div", { style: { width: size, height: size }, className: "flex shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-900", children: (name || "?").slice(0, 1).toUpperCase() });
}
function Modal({ title, onClose, children, wide }) {
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-4", onClick: onClose, children: _jsxs("div", { onClick: (e) => e.stopPropagation(), className: `max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl ${wide ? "sm:max-w-3xl" : "sm:max-w-lg"}`, children: [_jsxs("div", { className: "mb-4 flex items-start justify-between gap-3", children: [_jsx("h3", { className: "text-lg font-semibold text-[#1a213e]", children: title }), _jsx("button", { onClick: onClose, className: "rounded-full p-1 text-slate-500 hover:bg-slate-100", "aria-label": "close", children: _jsx(X, { className: "h-5 w-5" }) })] }), children] }) }));
}
const Progress = ({ pct }) => (_jsx("div", { className: "h-2 w-full overflow-hidden rounded-full bg-slate-200", children: _jsx("div", { className: "h-full bg-indigo-700 transition-all", style: { width: `${pct}%` } }) }));
function Toaster() {
    const [items, setItems] = useState([]);
    useEffect(() => {
        const h = (e) => {
            const d = e.detail, id = Date.now() + Math.random();
            setItems((i) => [...i, { id, ...d }]);
            setTimeout(() => setItems((i) => i.filter((x) => x.id !== id)), 4500);
        };
        window.addEventListener("toast", h);
        return () => window.removeEventListener("toast", h);
    }, []);
    return (_jsx("div", { className: "pointer-events-none fixed inset-x-4 bottom-20 z-[70] space-y-2 sm:bottom-4 sm:left-auto sm:w-96", children: items.map((i) => (_jsx("div", { className: `pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${i.type === "err" ? "bg-red-600" : "bg-emerald-600"}`, children: i.msg }, i.id))) }));
}
function LangSwitch() {
    const { lang, setLang, t } = useT();
    return (_jsxs("select", { "aria-label": t("language"), value: lang, onChange: (e) => setLang(e.target.value), className: "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm", children: [_jsx("option", { value: "en", children: "English" }), _jsx("option", { value: "pa", children: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40" }), _jsx("option", { value: "hi", children: "Hinglish" }), _jsx("option", { value: "hd", children: "\u0939\u093F\u0928\u094D\u0926\u0940" })] }));
}
function AuthShell({ title, sub, children }) {
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center brand-bg p-4", children: _jsxs("div", { className: "w-full max-w-md", children: [_jsx("div", { className: "mb-3 flex justify-end", children: _jsx(LangSwitch, {}) }), _jsxs("div", { className: "mb-4 flex flex-col items-center text-center", children: [_jsx(Logo, { className: "h-14" }), _jsx("p", { className: "mt-1 text-sm font-medium text-[#f47b3c]", children: BRAND.tagline })] }), _jsxs(Card, { className: "p-6", children: [_jsxs("div", { className: "mb-5", children: [_jsx("h1", { className: "text-lg font-bold text-[#1a213e]", children: title }), sub && _jsx("p", { className: "text-xs text-slate-500", children: sub })] }), children] }), _jsxs("p", { className: "mt-4 text-center text-xs text-slate-500", children: [BRAND.name, " \u00B7 ", BRAND.tagline] })] }) }));
}
function FilePick({ label, hint, accept, onPick, file, error }) {
    return (_jsxs(Field, { label: label, hint: hint, children: [_jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3", children: [_jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-indigo-900 ring-1 ring-slate-300", children: [_jsx(Upload, { className: "h-4 w-4" }), " ", file ? "✓" : "", " ", _jsx(FileChoose, {}), _jsx("input", { type: "file", accept: accept, className: "hidden", onChange: (e) => onPick(e.target.files?.[0] ?? null) })] }), _jsx("span", { className: "min-w-0 truncate text-sm text-slate-600", children: file?.name ?? "" })] }), error && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: error })] }));
}
const GENDER_KEYS = ["male", "female", "other", "prefer_not_to_say"];
const GKEY = { male: "g_male", female: "g_female", other: "g_other", prefer_not_to_say: "g_pns" };
const gLabel = (t, g) => (g ? t(GKEY[g] ?? "g_unset") : t("g_unset"));
function GenderSelect({ value, onChange, required = true }) {
    const { t } = useT();
    return (_jsx(Field, { label: t("gender"), children: _jsxs("select", { className: inp, value: value, onChange: (e) => onChange(e.target.value), required: required, children: [_jsx("option", { value: "", children: t("pick_gender") }), GENDER_KEYS.map((g) => _jsx("option", { value: g, children: t(GKEY[g]) }, g))] }) }));
}
const TK_TONE = { open: "blue", in_progress: "amber", resolved: "green", closed: "slate" };
const TK_CATS = ["question", "technical", "complaint", "request", "other"];
const fmtTs = (v) => fmtDT(v);
/* ---- Help & Support: a ticket thread, shared by student, teacher and admin ---- */
function TicketThread({ id, role, isAdmin, onBack, onChanged }) {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("ticket_get", { id }, role), [id]);
    const [body, setBody] = useState(""), [busy, setBusy] = useState(false), [files, setFiles] = useState([]);
    const send = async (e) => {
        e.preventDefault();
        if (!body.trim())
            return;
        setBusy(true);
        try {
            const attachment_paths = await uploadShots(files, role);
            await api("ticket_reply", { id, body, attachment_paths }, role);
            setBody("");
            setFiles([]);
            reload();
            onChanged();
        }
        catch (x) {
            notify(x.message, "err");
        }
        finally {
            setBusy(false);
        }
    };
    const setStatus = async (status) => {
        try {
            await api("ticket_set_status", { id, status }, role);
            notify(t("saved"));
            reload();
            onChanged();
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    const gone = !!err && err === t("err_notfound");
    useEffect(() => { if (gone) {
        notify(t("tk_gone"), "err");
        onChanged();
        onBack();
    } }, [gone]);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (gone)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const tk = data.ticket;
    const closed = tk.status === "closed" && !isAdmin;
    return (_jsxs("div", { className: "space-y-3", children: [_jsxs(Btn, { variant: "ghost", onClick: onBack, children: [_jsx(ChevronLeft, { className: "h-4 w-4" }), t("close_btn")] }), _jsxs(Card, { children: [_jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", tk.ticket_no] }), _jsx(Chip, { tone: TK_TONE[tk.status], children: t("s_" + tk.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + tk.category) })] }), isAdmin && _jsx(Kebab, { items: [
                                    ...["open", "in_progress", "resolved", "closed"].filter((x) => x !== tk.status).map((x) => ({ label: tk.status === "closed" && x === "open" ? t("reopen") : t("s_" + x), onClick: () => setStatus(x) })),
                                    { label: t("delete"), del: { kind: "ticket", id, label: `#${tk.ticket_no} ${tk.subject}`, onDone: () => { onChanged(); onBack(); } } },
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#1a213e]", children: tk.subject }), isAdmin && _jsxs("p", { className: "text-xs text-slate-500", children: [tk.user_name, " \u00B7 ", t(tk.user_role), tk.school_name ? ` · ${tk.school_name}` : ""] }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("created"), ": ", fmtTs(tk.created_at)] })] }), _jsx("div", { className: "space-y-2", children: data.messages.map((m) => (_jsxs("div", { className: `max-w-[90%] rounded-2xl p-3 text-sm ${m.sender_role === "admin" ? "ml-auto bg-[#4f52e1] text-white" : "bg-white ring-1 ring-slate-200"}`, children: [_jsxs("p", { className: `mb-1 text-xs ${m.sender_role === "admin" ? "text-indigo-200" : "text-slate-500"}`, children: [m.sender_role === "admin" ? t("admin") : m.sender_name, " \u00B7 ", fmtTs(m.created_at)] }), _jsx(Txt, { text: m.body, dark: m.sender_role === "admin" }), _jsx(Attachments, { items: m.attachments })] }, m.id))) }), !closed && (_jsxs("form", { onSubmit: send, className: "space-y-2", children: [_jsx("textarea", { className: inp, rows: 3, maxLength: 4000, value: body, onChange: (e) => setBody(e.target.value), placeholder: t("reply"), required: true }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] }))] }));
}
function HelpTab({ role }) {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("my_tickets", {}, role), []);
    const [open, setOpen] = useState(null), [form, setForm] = useState(false);
    const [f, setF] = useState({ category: "question", subject: "", description: "" }), [busy, setBusy] = useState(false), [fe, setFe] = useState(""), [shots, setShots] = useState([]);
    const create = async (e) => {
        e.preventDefault();
        setFe("");
        setBusy(true);
        try {
            const attachment_paths = await uploadShots(shots, role);
            await api("create_ticket", { ...f, attachment_paths }, role);
            notify(t("saved"));
            setShots([]);
            setForm(false);
            setF({ category: "question", subject: "", description: "" });
            reload();
        }
        catch (x) {
            setFe(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    if (open)
        return _jsx(TicketThread, { id: open, role: role, isAdmin: false, onBack: () => { setOpen(null); reload(); }, onChanged: reload });
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    return (_jsxs(_Fragment, { children: [_jsx(ContactCard, {}), _jsxs(Btn, { "data-tut": "new-req", onClick: () => setForm(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_req")] }), !(data?.tickets ?? []).length ? _jsx(Empty, { text: t("no_tickets") }) : data.tickets.map((k) => (_jsx("button", { onClick: () => setOpen(k.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-indigo-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", k.ticket_no] }), _jsx(Chip, { tone: TK_TONE[k.status], children: t("s_" + k.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + k.category) })] }), _jsx("p", { className: "font-semibold text-[#1a213e]", children: k.subject }), _jsx("p", { className: "text-xs text-slate-500", children: fmtTs(k.updated_at) })] }) }, k.id))), form && (_jsx(Modal, { title: t("new_req"), onClose: () => setForm(false), children: _jsxs("form", { onSubmit: create, className: "space-y-4", children: [_jsx(Field, { label: t("category"), children: _jsx("select", { className: inp, value: f.category, onChange: (e) => setF({ ...f, category: e.target.value }), children: TK_CATS.map((c) => _jsx("option", { value: c, children: t("c_" + c) }, c)) }) }), _jsx(Field, { label: t("subject"), children: _jsx("input", { className: inp, value: f.subject, maxLength: 150, minLength: 3, required: true, onChange: (e) => setF({ ...f, subject: e.target.value }) }) }), _jsxs(Field, { label: t("description"), children: [_jsx("textarea", { className: inp, rows: 5, maxLength: 4000, required: true, value: f.description, onChange: (e) => setF({ ...f, description: e.target.value }) }), _jsx(LinkHint, {})] }), _jsx(Err, { msg: fe }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("submit") })] }) }))] }));
}
const FileChoose = () => { const { t } = useT(); return _jsx(_Fragment, { children: t("choose_file") }); };
const Err = ({ msg, k }) => {
    const { t, lang } = useT();
    const seen = useRef({ msg, lang });
    if (seen.current.msg !== msg)
        seen.current = { msg, lang };
    const shown = k ? t(k) : msg;
    if (!shown)
        return null;
    if (!k && seen.current.lang !== lang)
        return null; // a message written in the old language is never left on screen
    return _jsx("div", { className: "rounded-xl bg-red-50 p-3 text-sm text-red-700", children: shown });
};
/* ====================== v4: links, screenshots, doubts ====================== */
const URL_RE = /((?:https?:\/\/|www\.)[^\s<>"'`]+)/gi;
// Turns any http(s) / www. address inside plain text into a safe clickable link (only http/https are ever linked).
function Linkify({ text, dark }) {
    const parts = String(text ?? "").split(URL_RE);
    return (_jsx(_Fragment, { children: parts.map((p, i) => {
            if (i % 2 === 0)
                return p;
            let url = p, tail = "";
            for (;;) {
                const m = url.match(/[.,;:!?'"\]}>]$/);
                const closeP = url.endsWith(")") && (url.match(/\)/g)?.length ?? 0) > (url.match(/\(/g)?.length ?? 0);
                if (!m && !closeP)
                    break;
                tail = url.slice(-1) + tail;
                url = url.slice(0, -1);
            }
            const href = /^https?:\/\//i.test(url) ? url : "https://" + url;
            let ok = false;
            try {
                const u = new URL(href);
                ok = (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
            }
            catch { /* not a url */ }
            if (!ok)
                return p;
            return _jsxs("span", { children: [_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer nofollow", onClick: (e) => e.stopPropagation(), className: `break-all underline underline-offset-2 ${dark ? "text-sky-200" : "text-indigo-700"}`, children: url }), tail] }, i);
        }) }));
}
const Txt = ({ text, className = "", dark }) => (_jsx("p", { className: `whitespace-pre-wrap break-words ${className}`, children: _jsx(Linkify, { text: text, dark: dark }) }));
const LinkHint = () => { const { t } = useT(); return _jsx("span", { className: "mt-1 block text-xs text-slate-400", children: t("link_hint") }); };
function Thumb({ file, onRemove }) {
    const [u, setU] = useState("");
    useEffect(() => { const x = URL.createObjectURL(file); setU(x); return () => URL.revokeObjectURL(x); }, [file]);
    return (_jsxs("div", { className: "relative", children: [_jsx("img", { src: u, alt: "", className: "h-20 w-20 rounded-lg object-cover ring-1 ring-slate-200" }), _jsx("button", { type: "button", onClick: onRemove, "aria-label": "remove", className: "absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white shadow", children: _jsx(X, { className: "h-3 w-3" }) })] }));
}
// pick up to `max` screenshots, with previews before sending
function Shots({ files, setFiles, max = 3 }) {
    const { t } = useT();
    const [e, setE] = useState("");
    const add = (list) => {
        setE("");
        if (!list)
            return;
        const next = [...files];
        for (const f0 of Array.from(list)) {
            const f = fixType(f0);
            const er = checkFile(f, IMG, 5);
            if (er) {
                setE(`${f.name}: ${er}`);
                continue;
            }
            if (next.length >= max) {
                setE(t("max_shots").replace("{n}", String(max)));
                break;
            }
            next.push(f);
        }
        setFiles(next);
    };
    return (_jsxs(Field, { label: `${t("shots")} (${t("optional")})`, hint: t("shots_hint").replace("{n}", String(max)), children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3", children: [files.map((f, i) => _jsx(Thumb, { file: f, onRemove: () => setFiles(files.filter((_, j) => j !== i)) }, f.name + i)), files.length < max && (_jsxs("label", { className: "inline-flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg bg-white text-xs font-medium text-indigo-900 ring-1 ring-slate-300", children: [_jsx(Camera, { className: "h-5 w-5" }), t("i_add"), _jsx("input", { type: "file", multiple: true, accept: IMG.join(","), className: "hidden", onChange: (ev) => { add(ev.target.files); ev.target.value = ""; } })] }))] }), e && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: e })] }));
}
const uploadShots = (files, role) => Promise.all(files.map((f) => uploadFile("support", f, f.name, role, () => { })));
function Attachments({ items }) {
    const { t } = useT();
    const list = (items ?? []).filter((x) => x.url);
    if (!list.length)
        return null;
    return (_jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: list.map((x) => (_jsx("a", { href: x.url, target: "_blank", rel: "noopener noreferrer", title: t("open_image"), className: "block", children: _jsx("img", { src: x.url, alt: "", loading: "lazy", className: "h-20 w-20 rounded-lg object-cover ring-1 ring-black/10" }) }, x.path))) }));
}
const DB_TONE = { open: "amber", answered: "blue", resolved: "green" };
function DoubtThread({ id, role, staff, onBack, onChanged }) {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("doubt_get", { id }, role), [id]);
    useEffect(() => {
        if (data)
            onChanged(); /* keep the list status in step with the opened thread */ // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data?.doubt?.status]);
    const [body, setBody] = useState(""), [files, setFiles] = useState([]), [busy, setBusy] = useState(false), [fe, setFe] = useState("");
    const send = async (e) => {
        e.preventDefault();
        setFe("");
        if (!body.trim())
            return;
        setBusy(true);
        try {
            const attachment_paths = await uploadShots(files, role);
            await api("doubt_reply", { id, body, attachment_paths }, role);
            setBody("");
            setFiles([]);
            reload();
            onChanged();
        }
        catch (x) {
            setFe(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const setStatus = async (status) => {
        try {
            await api("doubt_set_status", { id, status }, role);
            notify(t("saved"));
            reload();
            onChanged();
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const d = data.doubt;
    return (_jsxs("div", { className: "space-y-3", children: [_jsxs(Btn, { variant: "ghost", onClick: onBack, children: [_jsx(ChevronLeft, { className: "h-4 w-4" }), t("close_btn")] }), _jsxs(Card, { children: [_jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: DB_TONE[d.status], children: t("d_" + d.status) }), staff && _jsx(Chip, { tone: "slate", children: d.class_label })] }), staff && _jsx(Kebab, { items: [
                                    ...["answered", "resolved", "open"].filter((x) => x !== d.status).map((x) => ({ label: t("mark_" + x), onClick: () => setStatus(x) })),
                                    { label: t("delete"), del: { kind: "doubt", id, label: `${d.student_name} · ${d.activity_title}`, onDone: () => { onChanged(); onBack(); } } },
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#1a213e]", children: d.activity_title }), staff && _jsx("p", { className: "text-xs text-slate-500", children: d.student_name }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("created"), ": ", fmtTs(d.created_at)] })] }), _jsx("div", { className: "space-y-2", children: data.messages.map((m) => {
                    const mine = staff ? m.sender_role !== "student" : m.sender_role === "student";
                    return (_jsxs("div", { className: `max-w-[92%] rounded-2xl p-3 text-sm ${mine ? "ml-auto bg-[#4f52e1] text-white" : "bg-white ring-1 ring-slate-200"}`, children: [_jsxs("p", { className: `mb-1 text-xs ${mine ? "text-indigo-200" : "text-slate-500"}`, children: [m.sender_name, " \u00B7 ", fmtTs(m.created_at)] }), _jsx(Txt, { text: m.body, dark: mine }), _jsx(Attachments, { items: m.attachments })] }, m.id));
                }) }), _jsxs("form", { onSubmit: send, className: "space-y-3", children: [_jsx("textarea", { className: inp, rows: 3, maxLength: 4000, value: body, onChange: (e) => setBody(e.target.value), placeholder: t("reply"), required: true }), _jsx(Shots, { files: files, setFiles: setFiles }), _jsx(Err, { msg: fe }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] })] }));
}
// student side: ask / follow own doubts for one activity
function DoubtsSection({ a }) {
    const { t } = useT();
    const { data, reload } = useLoad(() => api("my_doubts", { activity_id: a.id }, "student"), [a.id]);
    const [ask, setAsk] = useState(false), [open, setOpen] = useState(null);
    const [text, setText] = useState(""), [files, setFiles] = useState([]), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
            const attachment_paths = await uploadShots(files, "student");
            const r = await api("create_doubt", { activity_id: a.id, description: text, attachment_paths }, "student");
            notify(t("doubt_sent"));
            setAsk(false);
            setText("");
            setFiles([]);
            reload();
            if (r?.id)
                setOpen(r.id); // show the posted question with its screenshots straight away
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const list = data?.doubts ?? [];
    return (_jsxs("div", { className: "space-y-3 border-t border-slate-200 pt-4", children: [_jsxs("div", { "data-tut": "doubt-box", className: "flex items-center justify-between gap-2", children: [_jsxs("h4", { className: "flex items-center gap-2 font-semibold text-[#1a213e]", children: [_jsx(MessageSquare, { className: "h-4 w-4" }), t("my_doubts")] }), _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", onClick: () => setAsk(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("ask_doubt")] })] }), !list.length ? _jsx("p", { className: "text-xs text-slate-500", children: t("no_doubts") }) : list.map((d) => (_jsxs("button", { onClick: () => setOpen(d.id), className: "block w-full rounded-xl bg-slate-50 p-3 text-left ring-1 ring-slate-200", children: [_jsxs("div", { className: "mb-1 flex items-center gap-2", children: [_jsx(Chip, { tone: DB_TONE[d.status], children: t("d_" + d.status) }), _jsx("span", { className: "text-xs text-slate-500", children: fmtTs(d.updated_at) })] }), _jsx("p", { className: "line-clamp-2 text-sm text-slate-700", children: d.description })] }, d.id))), ask && (_jsx(Modal, { title: t("ask_doubt"), onClose: () => setAsk(false), children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx("p", { className: "text-xs text-slate-500", children: a.title }), _jsxs(Field, { label: t("your_question"), children: [_jsx("textarea", { className: inp, rows: 5, minLength: 5, maxLength: 4000, required: true, value: text, onChange: (e) => setText(e.target.value) }), _jsx(LinkHint, {})] }), _jsx(Shots, { files: files, setFiles: setFiles }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] }) })), open && _jsx(Modal, { title: t("my_doubts"), onClose: () => { setOpen(null); reload(); }, children: _jsx(DoubtThread, { id: open, role: "student", staff: false, onBack: () => { setOpen(null); reload(); }, onChanged: reload }) })] }));
}
function DoubtsPage() {
    const { t } = useT();
    const { me, schools } = useScope();
    const [scope, setScope] = useState({ school_id: "", class_id: "" });
    const [fl, setFl] = useState({ status: "", activity: "", q: "" }), [open, setOpen] = useState(null);
    const { data, loading, err, reload } = useLoad(() => api("doubts_list", { school_id: scope.school_id || undefined, class_id: scope.class_id || undefined, status: fl.status || undefined }), [scope.school_id, scope.class_id, fl.status]);
    if (open)
        return _jsx(DoubtThread, { id: open, role: "staff", staff: true, onBack: () => { setOpen(null); reload(); }, onChanged: reload });
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const all = data?.doubts ?? [];
    const titles = uniq(all.map((d) => d.activity_title).filter(Boolean));
    const s = fl.q.trim().toLowerCase();
    const list = all.filter((d) => (!fl.activity || d.activity_title === fl.activity) && (!s || `${d.student_name} ${d.roll_number}`.toLowerCase().includes(s)));
    const withSchool = me?.role === "admin" && schools.length > 1;
    void withSchool;
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-5", children: [_jsx(ScopePicker, { value: scope, onChange: setScope }), _jsx(Field, { label: t("student"), children: _jsx("input", { className: inp, placeholder: t("search_nr"), value: fl.q, onChange: (e) => setFl({ ...fl, q: e.target.value }) }) }), _jsx(Field, { label: t("activities"), children: _jsxs("select", { className: inp, value: fl.activity, onChange: (e) => setFl({ ...fl, activity: e.target.value }), children: [_jsx("option", { value: "", children: t("all_acts") }), titles.map((x) => _jsx("option", { value: x, children: x }, x))] }) }), _jsx(Field, { label: t("st_label"), children: _jsxs("select", { className: inp, value: fl.status, onChange: (e) => setFl({ ...fl, status: e.target.value }), children: [_jsx("option", { value: "", children: t("all_status") }), ["open", "answered", "resolved"].map((x) => _jsx("option", { value: x, children: t("d_" + x) }, x))] }) })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("no_doubts") }) : list.map((d) => (_jsx("button", { onClick: () => setOpen(d.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-indigo-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: DB_TONE[d.status], children: t("d_" + d.status) }), _jsx(Chip, { tone: "slate", children: d.class_label })] }), _jsxs("p", { className: "font-semibold text-[#1a213e]", children: [d.student_name, " ", _jsxs("span", { className: "font-normal text-slate-500", children: ["\u00B7 ", t("roll"), " ", d.roll_number] })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [d.activity_title, " \u00B7 ", fmtTs(d.updated_at)] }), _jsx("p", { className: "mt-1 line-clamp-2 text-sm text-slate-600", children: d.description })] }) }, d.id)))] }));
}
/* ====================== v4: student photo ====================== */
function PhotoModal({ s, onClose, onSaved }) {
    const { t } = useT();
    const [file, setFile] = useState(null), [er, setEr] = useState(null), [pv, setPv] = useState("");
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    useEffect(() => { if (!file) {
        setPv("");
        return;
    } const u = URL.createObjectURL(file); setPv(u); return () => URL.revokeObjectURL(u); }, [file]);
    const pick = (f_) => { const f = fixType(f_); setFile(f); setEr(f ? checkFile(f, IMG, 5) : null); setErr(""); };
    const save = async () => {
        if (!file || er)
            return setErr(er || t("choose_file"));
        setBusy(true);
        setErr("");
        try {
            const small = await shrink(file, 600, 0.85);
            const path = await uploadFile("studentphoto", small, "photo.jpg", "staff", () => { });
            await api("set_student_photo", { id: s.id, photo_path: path });
            notify(t("saved"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const remove = async () => {
        setBusy(true);
        try {
            await api("set_student_photo", { id: s.id, remove: true });
            notify(t("saved"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: `${t("photo")} · ${s.student_name}`, onClose: onClose, children: _jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "flex justify-center", children: pv ? _jsx("img", { src: pv, alt: "", className: "h-32 w-32 rounded-full object-cover ring-2 ring-indigo-200" }) : _jsx(Avatar, { url: s.photo_url, name: s.student_name, size: 128 }) }), pv && _jsx("p", { className: "text-center text-xs text-slate-500", children: t("i_preview") }), _jsx(FilePick, { label: t("photo"), hint: t("img_rules"), accept: IMG.join(","), onPick: pick, file: file, error: er }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsx(Btn, { busy: busy, disabled: !file || !!er, onClick: save, className: "flex-1", children: t("save") }), s.photo_url && _jsx(Btn, { variant: "ghost", disabled: busy, onClick: remove, children: t("remove_photo") })] })] }) }));
}
/* ====================== v4: CSV import wizard (safe matching) ====================== */
const CSV_KEYS = ["student_name", "father_name", "roll_number", "dob", "mobile_number", "e_punjab_id", "gender"];
const FIELD_T = { student_name: "name", father_name: "father", roll_number: "roll", dob: "dob", mobile_number: "mobile", e_punjab_id: "epid", gender: "gender" };
const csvCell = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
function downloadText(name, text) {
    const url = URL.createObjectURL(new Blob(["﻿" + text], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function BulkModal({ defaultClass, onClose, onDone }) {
    const { t } = useT();
    const { me, classes, schools } = useScope();
    const withSchool = me?.role === "admin" && schools.length > 1;
    const [classId, setClassId] = useState(defaultClass || (classes.length === 1 ? classes[0].id : ""));
    const [rows, setRows] = useState([]), [prev, setPrev] = useState(null), [res, setRes] = useState(null);
    const [dec, setDec] = useState({}), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const hist = useLoad(() => api("csv_history"), []);
    const load = async (file) => {
        setPrev(null);
        setRes(null);
        setErr("");
        setRows([]);
        setDec({});
        if (!file)
            return;
        const table = parseCSV(await file.text());
        if (!table.length)
            return setErr(t("csv_empty"));
        const head = table[0].map((h) => h.trim().toLowerCase().replace(/^﻿/, ""));
        if (!head.includes("e_punjab_id"))
            return setErr(t("csv_need_epid"));
        const r = table.slice(1).filter((x) => x.some((c) => c.trim())).map((x) => Object.fromEntries(head.map((h, i) => [h, (x[i] ?? "").trim()])));
        if (!r.length)
            return setErr(t("csv_empty"));
        if (r.length > 200)
            return setErr(t("csv_max"));
        setRows(r);
    };
    const preview = async () => {
        if (!classId)
            return setErr(t("pick_class"));
        setBusy(true);
        setErr("");
        try {
            const p = await api("csv_preview", { class_id: classId, rows });
            setPrev(p);
            const d = {};
            for (const r of p.rows)
                if (r.status === "review")
                    d[r.row] = r.recommended === "update" ? "update" : "skip";
            setDec(d);
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const run = async () => {
        setBusy(true);
        setErr("");
        try {
            const r = await api("csv_import", { class_id: classId, rows, decisions: dec });
            setRes(r);
            onDone();
            hist.reload();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const undo = async (id) => {
        if (!window.confirm(t("confirm_undo")))
            return;
        try {
            const r = await api("csv_rollback", { batch_id: id });
            notify(`${t("i_undone")}: ${r.restored} / ${r.deactivated}`);
            hist.reload();
            onDone();
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    const template = () => downloadText("students-template.csv", CSV_KEYS.join(",") + "\nAmandeep Singh,Gurpreet Singh,1,2009-05-14,9876543210,EP123456,Male\n");
    const errorReport = () => {
        const bad = res.results.filter((r) => r.action === "failed");
        downloadText("import-errors.csv", ["row,student,error", ...bad.map((r) => [r.row, r.name, r.error].map(csvCell).join(","))].join("\n"));
    };
    const lab = (f) => t(FIELD_T[f] ?? f);
    const groups = prev ? [
        ["new", t("grp_new"), prev.rows.filter((r) => r.status === "new")],
        ["existing", t("grp_existing"), prev.rows.filter((r) => r.status === "update" || r.status === "unchanged")],
        ["review", t("grp_review"), prev.rows.filter((r) => r.status === "review")],
        ["error", t("grp_error"), prev.rows.filter((r) => r.status === "error")],
    ] : [];
    return (_jsx(Modal, { title: t("bulk"), onClose: onClose, wide: true, children: _jsxs("div", { className: "space-y-4 text-sm", children: [!prev && !res && (_jsxs(_Fragment, { children: [_jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: classId, onChange: (e) => setClassId(e.target.value), children: [_jsx("option", { value: "", children: t("select_class") }), classes.map((c) => _jsx("option", { value: c.id, children: classLabel(c, withSchool) }, c.id))] }) }), _jsxs("p", { className: "text-slate-600", children: [t("csv_help"), " ", _jsx("code", { children: CSV_KEYS.join(", ") })] }), _jsxs(Btn, { variant: "ghost", onClick: template, children: [_jsx(Download, { className: "h-4 w-4" }), t("i_template")] }), _jsx("input", { type: "file", accept: ".csv,text/csv", onChange: (e) => load(e.target.files?.[0] ?? null) }), rows.length > 0 && _jsxs("p", { children: [rows.length, " ", t("rows_ready")] }), _jsx(Err, { msg: err }), _jsxs(Btn, { busy: busy, disabled: !rows.length, onClick: preview, className: "w-full", children: [_jsx(Search, { className: "h-4 w-4" }), t("check_file")] }), (hist.data?.batches ?? []).length > 0 && (_jsxs("div", { className: "border-t border-slate-200 pt-3", children: [_jsx("p", { className: "mb-2 font-semibold text-[#1a213e]", children: t("recent_imports") }), hist.data.batches.slice(0, 5).map((b) => (_jsxs("div", { className: "flex items-center justify-between gap-2 py-1 text-xs text-slate-600", children: [_jsxs("span", { children: [fmtTs(b.created_at), " \u00B7 ", b.class_label, " \u00B7 +", b.added, " / ~", b.updated, " / \u2717", b.failed] }), b.rolled_back_at ? _jsx(Chip, { tone: "slate", children: t("i_undone") }) : _jsx(Btn, { variant: "ghost", className: "!px-2 !py-1 text-xs", onClick: () => undo(b.id), children: t("i_undo") })] }, b.id)))] }))] })), prev && !res && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap gap-2", children: [_jsxs(Chip, { tone: "green", children: [t("grp_new"), ": ", prev.counts.new] }), _jsxs(Chip, { tone: "blue", children: [t("grp_existing"), ": ", prev.counts.update + prev.counts.unchanged] }), _jsxs(Chip, { tone: "amber", children: [t("grp_review"), ": ", prev.counts.review] }), _jsxs(Chip, { tone: "red", children: [t("grp_error"), ": ", prev.counts.error] })] }), _jsx("p", { className: "rounded-xl bg-indigo-50 p-3 text-xs text-indigo-900", children: t("csv_rules").split("{h}").join(String(prev.high)).split("{r}").join(String(prev.review)) }), groups.map(([key, title, list]) => list.length > 0 && (_jsxs("div", { className: "space-y-2", children: [_jsxs("h4", { className: "font-semibold text-[#1a213e]", children: [title, " (", list.length, ")"] }), list.map((r) => (_jsxs("div", { className: `rounded-xl p-3 ring-1 ${key === "review" ? "bg-amber-50 ring-amber-200" : key === "error" ? "bg-red-50 ring-red-200" : "bg-white ring-slate-200"}`, children: [_jsxs("p", { className: "font-medium", children: ["#", r.row, " \u00B7 ", r.data?.student_name || "—", r.confidence > 0 && _jsxs("span", { className: "ml-2 text-xs text-slate-500", children: [t("confidence"), ": ", r.confidence, "%"] })] }), r.match && _jsxs("p", { className: "text-xs text-slate-600", children: [t("existing_is"), ": ", r.match.student_name, " \u00B7 ", t("roll"), " ", r.match.roll_number, " \u00B7 ", r.match.e_punjab_id] }), r.reason && _jsx("p", { className: "text-xs text-slate-600", children: r.reason }), r.changes?.length > 0 && _jsx("ul", { className: "mt-1 space-y-0.5 text-xs", children: r.changes.map((c) => _jsxs("li", { children: [_jsx("b", { children: lab(c.field) }), ": ", _jsx("span", { className: "text-slate-500 line-through", children: String(c.from ?? "—") }), " \u2192 ", _jsx("span", { className: "text-emerald-700", children: String(c.to) })] }, c.field)) }), key === "review" && (_jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: [["update", t("act_update")], ["create", t("act_create")], ["skip", t("act_skip")]].map(([v, l]) => (_jsxs("label", { className: `cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ring-1 ${dec[r.row] === v ? "bg-[#4f52e1] text-white ring-[#4f52e1]" : "bg-white text-slate-700 ring-slate-300"}`, children: [_jsx("input", { type: "radio", className: "hidden", name: `d${r.row}`, checked: dec[r.row] === v, onChange: () => setDec({ ...dec, [r.row]: v }) }), l] }, v))) }))] }, r.row)))] }, key))), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Btn, { busy: busy, onClick: run, className: "flex-1", children: t("confirm_import") }), _jsx(Btn, { variant: "ghost", onClick: () => setPrev(null), children: t("i_back") })] }), _jsx("p", { className: "text-xs text-slate-500", children: t("default_pw_note") })] })), res && (_jsxs("div", { className: "space-y-3", children: [_jsx("h4", { className: "font-semibold text-emerald-700", children: t("import_done") }), _jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-5", children: [["total", t("i_total")], ["added", t("i_added")], ["updated", t("i_updated")], ["skipped", t("i_skipped")], ["failed", t("i_failed")]].map(([k, l]) => (_jsxs("div", { className: "rounded-xl bg-slate-50 p-3 text-center ring-1 ring-slate-200", children: [_jsx("p", { className: "text-xl font-bold text-[#1a213e]", children: res.summary[k] }), _jsx("p", { className: "text-xs text-slate-500", children: l })] }, k))) }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("dups_prevented"), ": ", res.summary.duplicates_prevented] }), res.results.filter((r) => r.action === "failed").map((r) => _jsxs("p", { className: "text-red-700", children: ["#", r.row, " ", r.name, ": ", r.error] }, r.row)), _jsxs("div", { className: "flex flex-wrap gap-3", children: [res.summary.failed > 0 && _jsxs(Btn, { variant: "ghost", onClick: errorReport, children: [_jsx(Download, { className: "h-4 w-4" }), t("error_report")] }), _jsx(Btn, { variant: "ghost", onClick: () => undo(res.batch_id), children: t("i_undo") }), _jsx(Btn, { onClick: onClose, children: t("close_btn") })] })] }))] }) }));
}
/* ============================ Shared: password ============================ */
function ChangePassword({ role, forced, onDone }) {
    const { t } = useT();
    const [o, setO] = useState(""), [n, setN] = useState(""), [c, setC] = useState("");
    const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [ek, setEk] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        setEk("");
        if (n !== c)
            return setEk("pw_mismatch");
        setBusy(true);
        try {
            const r = await api("change_password", { old_password: forced ? "" : o, new_password: n }, role);
            tokenStore(role).setItem(TOKEN_KEY[role], r.token);
            notify(t("pw_done"));
            setO("");
            setN("");
            setC("");
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const form = (_jsxs("form", { onSubmit: go, className: "space-y-4", children: [forced && _jsx("p", { className: "rounded-xl bg-amber-50 p-3 text-sm text-amber-800", children: t("must_change") }), !forced && _jsx(Field, { label: t("old_pw"), children: _jsx("input", { type: "password", className: inp, value: o, onChange: (e) => setO(e.target.value), autoComplete: "current-password", required: true }) }), _jsx(Field, { label: t("new_pw"), children: _jsx("input", { type: "password", className: inp, value: n, onChange: (e) => setN(e.target.value), autoComplete: "new-password", required: true, minLength: 8 }) }), _jsx(Field, { label: t("confirm_pw"), children: _jsx("input", { type: "password", className: inp, value: c, onChange: (e) => setC(e.target.value), autoComplete: "new-password", required: true }) }), _jsx(Err, { msg: err, k: ek }), _jsxs(Btn, { type: "submit", busy: busy, className: "w-full", children: [_jsx(KeyRound, { className: "h-4 w-4" }), t("change_pw")] })] }));
    return forced ? _jsx(AuthShell, { title: t("change_pw"), children: form }) : _jsx(Card, { className: "max-w-md", children: form });
}
/* ============================== STUDENT PORTAL ============================== */
function StudentApp() {
    const { t } = useT();
    const [me, setMe] = useState(null), [boot, setBoot] = useState(true), [tab, setTab] = useState("activities"), [focus, setFocus] = useState(null), [legalOk, setLegalOk] = useState(false);
    const loadMe = useCallback(async () => {
        if (localStorage.getItem(TOKEN_KEY.student)) {
            try {
                setMe((await api("me", {}, "student")).student);
            }
            catch { /* login shown */ }
        }
        setBoot(false);
    }, []);
    useEffect(() => { loadMe(); }, [loadMe]);
    if (boot)
        return _jsx(Spinner, {});
    if (!me)
        return _jsx(StudentLogin, { onDone: loadMe });
    if (me.must_change_password)
        return _jsx(ChangePassword, { role: "student", forced: true, onDone: loadMe });
    const tabs = [["activities", ClipboardList, t("activities")], ["leave", CalendarDays, t("leave")], ["notices", Bell, t("notices")], ["help", LifeBuoy, t("help")], ["profile", User, t("profile")]];
    const studentLogout = async () => { await pushOff("student"); try {
        localStorage.removeItem(TOKEN_KEY.student);
    }
    catch { /* ignore */ } location.reload(); };
    const microFor = { activities: "s_activities", leave: "s_leave", notices: "s_notices", help: "s_help" }[tab];
    return (_jsx(TutProvider, { uid: String(me.id ?? me.student_name), main: "student", ready: legalOk, children: _jsxs("div", { className: "min-h-screen brand-bg pb-24", children: [_jsx("header", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur", children: _jsxs("div", { className: "mx-auto flex max-w-2xl items-center gap-3 px-4 py-3", children: [_jsx(Mascot, { className: "h-9 w-9 shrink-0 max-[399px]:hidden" }), _jsx(Avatar, { url: me.photo_url, name: me.student_name }), _jsxs("div", { "data-tut": "me", className: "min-w-0 flex-1", children: [_jsx("p", { className: "truncate text-sm font-semibold text-[#1a213e]", children: me.student_name }), _jsxs("p", { className: "text-xs text-slate-500", children: [me.classes.schools?.name ? me.classes.schools.name + " · " : "", me.classes.class_name, " ", me.classes.section, " \u00B7 ", t("roll"), " ", me.roll_number] })] }), _jsx(NotificationBell, { role: "student", onOpen: (n) => { if ((n.kind === "activity" || n.kind === "reminder") && n.ref_id) {
                                    setTab("activities");
                                    setFocus({ id: n.ref_id, k: Date.now() });
                                }
                                else if (n.kind === "notice")
                                    setTab("notices");
                                else
                                    setTab("activities"); } }), _jsx(TutBtnC, { tid: "student" }), _jsx(LangSwitch, {})] }) }), _jsx(NotifyGate, {}), _jsxs("main", { "data-tut": "page", className: "mx-auto max-w-2xl space-y-4 px-4 py-4", children: [microFor && _jsx(Micro, { id: microFor }, tab), tab === "activities" && _jsx(WelcomeBarC, { portal: "student", tid: "student" }), tab === "activities" && _jsx(ActivitiesTab, { focusId: focus?.id }, focus?.k ?? 0), tab === "leave" && _jsx(LeaveTab, { me: me }), tab === "notices" && _jsx(NoticesStudent, {}), tab === "help" && _jsx(HelpTab, { role: "student" }), tab === "profile" && _jsx(ProfileTab, { me: me, onChanged: loadMe })] }), _jsx("nav", { className: "fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white", children: _jsx("div", { className: "mx-auto grid max-w-2xl grid-cols-5", children: tabs.map(([id, Icon, label]) => (_jsxs("button", { "data-tut": "tab-" + id, onClick: () => setTab(id), className: `flex flex-col items-center gap-1 py-3 text-xs font-medium ${tab === id ? "text-[#1a213e]" : "text-slate-400"}`, children: [_jsx(Icon, { className: "h-6 w-6" }), label] }, id))) }) }), _jsx(LegalGate, { role: "student", onCleared: () => setLegalOk(true), onLogout: studentLogout })] }) }));
}
function StudentLogin({ onDone }) {
    const { t, lang } = useT();
    const dir = useLoad(() => api("directory", {}, "student"), []);
    const [schoolId, setSchoolId] = useState(localStorage.getItem("sp_last_school") ?? "");
    const [classId, setClassId] = useState(localStorage.getItem("sp_last_class") ?? "");
    const [roll, setRoll] = useState(localStorage.getItem("sp_last_roll") ?? ""), [pw, setPw] = useState("");
    const [first, setFirst] = useState(false), [epid, setEpid] = useState(""), [dob, setDob] = useState("");
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    useEffect(() => { setErr(""); }, [lang]);
    const schools = dir.data?.schools ?? [];
    const classes = schools.find((x) => x.id === schoolId)?.classes ?? [];
    useEffect(() => {
        if (!schools.length)
            return;
        let sid = schoolId;
        if (!schools.some((x) => x.id === sid))
            sid = schools.length === 1 ? schools[0].id : "";
        if (sid !== schoolId)
            setSchoolId(sid);
        const cl = schools.find((x) => x.id === sid)?.classes ?? [];
        let cid = classId;
        if (!cl.some((x) => x.id === cid))
            cid = cl.length === 1 ? cl[0].id : "";
        if (cid !== classId)
            setClassId(cid);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dir.data, schoolId]);
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (!classId)
            return setErr(t("pick_class"));
        setBusy(true);
        try {
            const r = await api("login_student", { class_id: classId, roll_number: roll, password: first ? "" : pw, ...(first ? { first_time: true, e_punjab_id: epid, dob } : {}) }, "student");
            localStorage.setItem(TOKEN_KEY.student, r.token);
            localStorage.setItem("sp_last_roll", roll);
            localStorage.setItem("sp_last_school", schoolId);
            localStorage.setItem("sp_last_class", classId);
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(AuthShell, { title: t("student"), sub: t("app"), children: dir.loading && !dir.data ? _jsx(Spinner, {}) : dir.err ? _jsx(ErrorBox, { msg: dir.err, retry: dir.reload }) : (_jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: schoolId, onChange: (e) => { setSchoolId(e.target.value); setClassId(""); }, required: true, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: classId, onChange: (e) => setClassId(e.target.value), required: true, disabled: !schoolId, children: [_jsx("option", { value: "", children: t("select_class") }), classes.map((x) => _jsxs("option", { value: x.id, children: [x.class_name, " ", x.section] }, x.id))] }) }), _jsx(Field, { label: t("roll"), children: _jsx("input", { className: inp, inputMode: "numeric", value: roll, onChange: (e) => setRoll(e.target.value), required: true }) }), _jsxs("label", { className: "flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700", children: [_jsx("input", { type: "checkbox", checked: first, onChange: (e) => { setFirst(e.target.checked); setPw(""); setErr(""); }, className: "h-5 w-5" }), t("first_time")] }), !first && _jsx(Field, { label: t("password"), children: _jsx("input", { type: "password", className: inp, value: pw, onChange: (e) => setPw(e.target.value), autoComplete: "current-password", required: true }) }), first && (_jsxs("div", { className: "space-y-4 rounded-xl bg-indigo-50 p-3", children: [_jsx("p", { className: "text-xs text-indigo-900", children: t("first_nopw") }), _jsx(Field, { label: t("epid"), children: _jsx("input", { className: inp, value: epid, onChange: (e) => setEpid(e.target.value), required: true }) }), _jsx(Field, { label: t("dob"), children: _jsx("input", { type: "date", className: inp, value: dob, onChange: (e) => setDob(e.target.value), required: true }) })] })), _jsx(Err, { msg: err }), err && !first && _jsx("p", { className: "text-xs text-slate-600", children: t("login_hint") }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: t("login") })] })) }));
}
function ActivitiesTab({ focusId }) {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("student_activities", {}, "student"), []);
    const [openId, setOpenId] = useState(null);
    const handled = useRef(false);
    useEffect(() => {
        if (!focusId || handled.current || !data)
            return;
        handled.current = true;
        if ((data.activities ?? []).some((a) => a.id === focusId))
            setOpenId(focusId);
    }, [focusId, data]);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = data?.activities ?? [];
    if (!list.length)
        return _jsx(Empty, { text: t("no_activities") });
    const open = list.find((a) => a.id === openId);
    return (_jsxs(_Fragment, { children: [list.map((a) => (_jsxs("div", { "data-tut": "act-card", role: "button", tabIndex: 0, onClick: () => setOpenId(a.id), onKeyDown: (e) => { if (e.key === "Enter")
                    setOpenId(a.id); }, className: "td-up block w-full cursor-pointer rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-200 active:bg-slate-50", children: [_jsxs("div", { "data-tut": "act-chips", className: "mb-2 flex flex-wrap items-center gap-2", children: [a.submission ? _jsx(Chip, { tone: "green", children: t("submitted") }) : _jsx(Chip, { tone: "amber", children: t("pending") }), a.submission?.is_late && _jsx(Chip, { tone: "red", children: t("late") }), a.status === "closed" && _jsx(Chip, { tone: "slate", children: t("closed") })] }), _jsx("h3", { className: "font-semibold text-[#1a213e]", children: a.title }), _jsx(Txt, { className: "mt-1 line-clamp-2 text-sm text-slate-600", text: a.description }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] })] }, a.id))), open && _jsx(ActivityModal, { a: open, onClose: () => setOpenId(null), onChanged: reload })] }));
}
function ActivityModal({ a, onClose, onChanged }) {
    const { t } = useT();
    const need = Math.max(1, Math.min(10, Number(a.required_images) || 1));
    const [files, setFiles] = useState(() => Array(need).fill(null)), [ferrs, setFerrs] = useState(() => Array(need).fill(null)), [desc, setDesc] = useState("");
    const [pct, setPct] = useState(0), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const pick = (k, f_) => {
        const f = fixType(f_);
        setFiles((l) => l.map((x, j) => (j === k ? f : x)));
        setFerrs((l) => l.map((x, j) => (j === k ? (f ? checkFile(f, IMG, 10) : null) : x)));
        setErr("");
    };
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (files.some((f) => !f))
            return setErr(t("imgs_pick_all"));
        if (ferrs.some(Boolean))
            return setErr(ferrs.find(Boolean));
        setBusy(true);
        setPct(0);
        try {
            const paths = [];
            for (let k = 0; k < need; k++)
                paths.push(await uploadFile("submission", files[k], files[k].name, "student", (p) => setPct(Math.round(((k + p / 100) / need) * 100))));
            await api("submit_activity", { activity_id: a.id, screenshot_paths: paths, description: desc }, "student");
            notify(t("done_shot"));
            setFiles(Array(need).fill(null));
            setDesc("");
            onChanged();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsxs(Modal, { title: a.title, onClose: onClose, children: [_jsx(Micro, { id: "s_activity", delay: 900 }), _jsxs("div", { className: "space-y-4 text-sm", children: [_jsx(Txt, { className: "text-slate-700", text: a.description }), a.instructions && _jsxs("div", { children: [_jsx("p", { className: "mb-1 font-semibold text-slate-800", children: t("instructions") }), _jsx(Txt, { className: "text-slate-700", text: a.instructions })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] }), need > 1 && _jsx("p", { "data-testid": "imgs-need", className: "rounded-xl bg-indigo-50 p-2 text-xs font-medium text-indigo-800", children: fillT(t("imgs_need"), { n: need }) }), a.reference_url && _jsxs("a", { href: a.reference_url, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 text-indigo-800 underline", children: [_jsx(FileText, { className: "h-4 w-4" }), a.reference_file_name || t("reference")] }), a.submission && (_jsxs("div", { className: "rounded-xl bg-emerald-50 p-3", children: [_jsxs("p", { className: "mb-2 flex items-center gap-2 font-semibold text-emerald-700", children: [_jsx(CheckCircle2, { className: "h-4 w-4" }), t("submitted"), " \u00B7 ", fmtDT(a.submission.submitted_at), " ", a.submission.is_late && _jsx(Chip, { tone: "red", children: t("late") })] }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [a.submission.screenshot_url && _jsx("img", { src: a.submission.screenshot_url, alt: "", className: "max-h-60 rounded-lg" }), (a.submission.extra_urls ?? []).map((u, k) => _jsx("img", { src: u, alt: "", className: "max-h-60 rounded-lg" }, k))] })] })), a.can_submit && (_jsxs("form", { onSubmit: go, className: "space-y-3 border-t border-slate-200 pt-4", children: [_jsx("h4", { className: "font-semibold text-[#1a213e]", children: a.submission ? t("resubmit") : t("upload_shot") }), _jsx("div", { "data-tut": "act-upload", className: "space-y-3", children: files.map((f, k) => _jsx(FilePick, { label: need > 1 ? fillT(t("img_n_of"), { a: k + 1, b: need }) : t("upload_shot"), hint: t("img_rules"), accept: IMG.join(","), onPick: (x) => pick(k, x), file: f, error: ferrs[k] }, k)) }), _jsx("div", { "data-tut": "act-desc", children: _jsx(Field, { label: `${t("description")} (${t("optional")})`, children: _jsx("textarea", { className: inp, rows: 2, maxLength: 1000, value: desc, onChange: (e) => setDesc(e.target.value) }) }) }), busy && _jsxs("div", { children: [_jsxs("p", { className: "mb-1 text-xs text-slate-500", children: [t("uploading"), " ", pct, "%"] }), _jsx(Progress, { pct: pct })] }), _jsx(Err, { msg: err }), _jsx("div", { "data-tut": "act-submit", children: _jsxs(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: [_jsx(Upload, { className: "h-4 w-4" }), t("submit")] }) })] })), !a.can_submit && !a.submission && _jsx(Chip, { tone: "slate", children: t("closed") }), _jsx(DoubtsSection, { a: a })] })] }));
}
function LeaveTab({ me }) {
    const { t } = useT();
    const hist = useLoad(() => api("my_leaves", {}, "student"), []);
    const [f, setF] = useState({ subject: "", start: "", end: "", reason: "" });
    const [file, setFile] = useState(null), [ferr, setFerr] = useState(null);
    const [pct, setPct] = useState(0), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const [done, setDone] = useState(null);
    const pick = (x_) => { const x = fixType(x_); setFile(x); setFerr(x ? checkFile(x, IMG_PDF, 10) : null); setErr(""); };
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        setDone(null);
        if (!f.start || !f.end)
            return setErr("Dates required.");
        if (f.end < f.start)
            return setErr("End date cannot be before the start date.");
        if (ferr)
            return setErr(ferr);
        setBusy(true);
        setPct(0);
        try {
            let attachment_path;
            if (file)
                attachment_path = await uploadFile("leave", file, file.name, "student", setPct);
            const r = await api("create_leave", { subject: f.subject, leave_start_date: f.start, leave_end_date: f.end, reason: f.reason, attachment_path, attachment_name: file?.name }, "student");
            setDone(r);
            setF({ subject: "", start: "", end: "", reason: "" });
            setFile(null);
            hist.reload();
            notify(t("done_leave"));
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const leaves = hist.data?.leaves ?? [];
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsx("p", { className: "mb-2 text-xs font-semibold uppercase text-slate-500", children: t("auto_info") }), _jsxs("div", { className: "grid grid-cols-2 gap-2 text-sm", children: [_jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("name") }), _jsx("p", { className: "font-medium", children: me.student_name })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("father") }), _jsx("p", { className: "font-medium", children: me.father_name })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("school") }), _jsx("p", { className: "font-medium", children: me.classes.schools?.name ?? "" })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("class") }), _jsxs("p", { className: "font-medium", children: [me.classes.class_name, " ", me.classes.section] })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("roll") }), _jsx("p", { className: "font-medium", children: me.roll_number })] })] })] }), done && (_jsxs("div", { className: "rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800", children: [_jsxs("p", { className: "flex items-center gap-2 font-semibold", children: [_jsx(CheckCircle2, { className: "h-5 w-5" }), t("done_leave")] }), _jsxs("p", { className: "mt-1", children: [t("app_id"), ": ", _jsxs("b", { children: ["#", String(done.id).slice(0, 8).toUpperCase()] }), " \u00B7 ", fmtDT(done.submitted_at)] })] })), _jsx(Card, { children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("subject"), children: _jsx("input", { className: inp, value: f.subject, maxLength: 150, onChange: (e) => setF({ ...f, subject: e.target.value }), required: true, minLength: 3 }) }), _jsxs("div", { "data-tut": "lv-dates", className: "grid grid-cols-2 gap-3", children: [_jsx(Field, { label: t("start"), children: _jsx("input", { type: "date", className: `${inp} min-w-0 !px-2 text-sm`, value: f.start, onChange: (e) => setF({ ...f, start: e.target.value }), required: true }) }), _jsx(Field, { label: t("end"), children: _jsx("input", { type: "date", className: `${inp} min-w-0 !px-2 text-sm`, min: f.start, value: f.end, onChange: (e) => setF({ ...f, end: e.target.value }), required: true }) })] }), _jsx(Field, { label: t("reason"), children: _jsx("textarea", { className: inp, rows: 4, maxLength: 2000, value: f.reason, onChange: (e) => setF({ ...f, reason: e.target.value }), required: true, minLength: 5 }) }), _jsx(FilePick, { label: `${t("attachment")} (${t("optional")})`, hint: t("file_rules"), accept: IMG_PDF.join(","), onPick: pick, file: file, error: ferr }), busy && _jsxs("div", { children: [_jsxs("p", { className: "mb-1 text-xs text-slate-500", children: [t("uploading"), " ", pct, "%"] }), _jsx(Progress, { pct: pct })] }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: t("submit") })] }) }), _jsx("h2", { "data-tut": "lv-hist", className: "pt-2 text-base font-semibold text-[#1a213e]", children: t("my_leaves") }), hist.loading && !hist.data ? _jsx(Spinner, {}) : hist.err ? _jsx(ErrorBox, { msg: hist.err, retry: hist.reload }) : !leaves.length ? _jsx(Empty, { text: t("no_leaves") }) : leaves.map((l) => (_jsxs(Card, { children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsx("h3", { className: "font-semibold", children: l.subject }), _jsxs("span", { className: "text-xs text-slate-400", children: ["#", String(l.id).slice(0, 8).toUpperCase()] })] }), _jsxs("p", { className: "text-sm text-slate-600", children: [fmtD(l.leave_start_date), " \u2192 ", fmtD(l.leave_end_date)] }), _jsx(Txt, { className: "mt-1 text-sm text-slate-600", text: l.reason }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [fmtDT(l.submitted_at), l.attachment_url && _jsxs(_Fragment, { children: [" \u00B7 ", _jsx("a", { className: "text-indigo-800 underline", href: l.attachment_url, target: "_blank", rel: "noreferrer", children: t("view") })] })] })] }, l.id)))] }));
}
function ProfileTab({ me, onChanged }) {
    const { t } = useT();
    const [mobile, setMobile] = useState(me.mobile_number), [photo, setPhoto] = useState(null), [ferr, setFerr] = useState(null);
    const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [pct, setPct] = useState(0), [showPw, setShowPw] = useState(false);
    const pick = (f_) => { const f = fixType(f_); setPhoto(f); setFerr(f ? checkFile(f, IMG, 10) : null); setErr(""); };
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (ferr)
            return setErr(ferr);
        setBusy(true);
        try {
            let photo_path;
            if (photo)
                photo_path = await uploadFile("photo", await shrink(photo), "photo.jpg", "student", setPct);
            await api("update_profile", { mobile_number: mobile, photo_path }, "student");
            notify(t("updated"));
            setPhoto(null);
            onChanged();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const rows = [[t("name"), me.student_name], [t("father"), me.father_name], [t("school"), me.classes.schools?.name ?? ""], [t("class"), `${me.classes.class_name} ${me.classes.section}`], [t("roll"), String(me.roll_number)], [t("gender"), gLabel(t, me.gender)], [t("epid"), me.e_punjab_id]];
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsxs("div", { className: "mb-4 flex items-center gap-4", children: [_jsx(Avatar, { url: me.photo_url, name: me.student_name, size: 72 }), _jsxs("div", { children: [_jsx("p", { className: "text-lg font-semibold text-[#1a213e]", children: me.student_name }), _jsxs("p", { className: "text-sm text-slate-500", children: [me.classes.class_name, " ", me.classes.section] })] })] }), _jsx("dl", { className: "grid grid-cols-2 gap-3 text-sm", children: rows.map(([k, v]) => (_jsxs("div", { children: [_jsx("dt", { className: "text-slate-500", children: k }), _jsx("dd", { className: "font-medium", children: v })] }, k))) })] }), _jsx(Card, { children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("mobile"), children: _jsx("input", { className: inp, inputMode: "numeric", value: mobile, onChange: (e) => setMobile(e.target.value), required: true }) }), _jsx(FilePick, { label: `${t("photo")} (${t("optional")})`, hint: "JPG / PNG / WEBP", accept: IMG.join(","), onPick: pick, file: photo, error: ferr }), busy && photo && _jsx(Progress, { pct: pct }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("update_details") })] }) }), _jsx("p", { className: "rounded-xl bg-indigo-50 p-3 text-xs text-indigo-900", children: t("storage_note") }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsxs(Btn, { variant: "ghost", onClick: () => setShowPw(!showPw), children: [_jsx(KeyRound, { className: "h-4 w-4" }), t("change_pw")] }), _jsxs(Btn, { variant: "ghost", onClick: async () => { await pushOff("student"); localStorage.removeItem(TOKEN_KEY.student); location.reload(); }, children: [_jsx(LogOut, { className: "h-4 w-4" }), t("logout")] })] }), showPw && _jsx(ChangePassword, { role: "student", onDone: () => setShowPw(false) })] }));
}
/* ========================= TEACHER / ADMIN PORTAL ========================= */
function StaffApp({ portal }) {
    const { t } = useT();
    const [me, setMe] = useState(null), [boot, setBoot] = useState(true), [setup, setSetup] = useState(false);
    const load = useCallback(async () => {
        try {
            if (localStorage.getItem(TOKEN_KEY.staff))
                setMe((await api("staff_me")).staff);
            else if (portal === "admin")
                setSetup((await api("setup_status")).needsSetup);
        }
        catch { /* show login */ }
        setBoot(false);
    }, [portal]);
    useEffect(() => { load(); }, [load]);
    const logout = async () => { await pushOff("staff"); localStorage.removeItem(TOKEN_KEY.staff); try {
        sessionStorage.removeItem(TOKEN_KEY.staff);
    }
    catch { /* ignore */ } location.reload(); };
    useEffect(() => { if (me?.role === "school_admin")
        applyBrand("schooladmin"); }, [me]);
    if (boot)
        return _jsx(Spinner, {});
    if (!me)
        return setup ? _jsx(AdminSetup, { onDone: () => { setSetup(false); } }) : _jsx(StaffLogin, { portal: portal, onDone: load });
    if (portal === "admin" && me.role !== "admin")
        return (_jsxs(AuthShell, { title: t("admin"), children: [_jsx("p", { className: "mb-4 text-sm text-slate-600", children: "This page is only for the admin." }), _jsx(Btn, { onClick: logout, className: "w-full", children: t("logout") })] }));
    return _jsx(StaffShell, { me: me, portal: portal, logout: logout });
}
function StaffLogin({ portal, onDone }) {
    const { t, lang } = useT();
    const [u, setU] = useState(""), [p, setP] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    useEffect(() => { setErr(""); }, [lang]);
    const go = async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            const r = await api("login_staff", { username: u, password: p });
            localStorage.setItem(TOKEN_KEY.staff, r.token);
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(AuthShell, { title: t(portal), sub: t("app"), children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("username"), children: _jsx("input", { className: inp, value: u, onChange: (e) => setU(e.target.value), autoCapitalize: "none", required: true }) }), _jsx(Field, { label: t("password"), children: _jsx("input", { type: "password", className: inp, value: p, onChange: (e) => setP(e.target.value), required: true }) }), _jsx(Err, { msg: err }), _jsxs(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: [_jsx(ShieldCheck, { className: "h-4 w-4" }), t("login")] })] }) }));
}
function AdminSetup({ onDone }) {
    const { t } = useT();
    const [f, setF] = useState({ name: "", username: "", password: "", setup_key: "" }), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            await api("setup_admin", f);
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(AuthShell, { title: "First-time admin setup", sub: "Create the first admin account", children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("name"), children: _jsx("input", { className: inp, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }), required: true }) }), _jsx(Field, { label: t("username"), children: _jsx("input", { className: inp, value: f.username, onChange: (e) => setF({ ...f, username: e.target.value }), autoCapitalize: "none", required: true }) }), _jsx(Field, { label: t("password"), hint: "Min 8 characters", children: _jsx("input", { type: "password", className: inp, value: f.password, onChange: (e) => setF({ ...f, password: e.target.value }), required: true, minLength: 8 }) }), _jsx(Field, { label: "Setup key", hint: "The SETUP_KEY secret you set on the server", children: _jsx("input", { type: "password", className: inp, value: f.setup_key, onChange: (e) => setF({ ...f, setup_key: e.target.value }), required: true }) }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
const ScopeCtx = createContext({ me: null, classes: [], schools: [], reload: () => { }, go: () => { }, pre: null });
const useScope = () => useContext(ScopeCtx);
const classLabel = (c, withSchool = false) => `${withSchool && c.school_name ? c.school_name + " · " : ""}${c.class_name} ${c.section}`;
function ScopePicker({ value, onChange }) {
    const { t } = useT();
    const { me, classes, schools } = useScope();
    const isAdmin = me?.role === "admin";
    const opts = classes.filter((c) => !value.school_id || c.school_id === value.school_id);
    return (_jsxs(_Fragment, { children: [isAdmin && schools.length > 1 && (_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: value.school_id, onChange: (e) => onChange({ school_id: e.target.value, class_id: "" }), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) })), classes.length > 1 && (_jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: value.class_id, onChange: (e) => onChange({ ...value, class_id: e.target.value }), children: [_jsx("option", { value: "", children: t("all_classes") }), opts.map((c) => _jsx("option", { value: c.id, children: classLabel(c, isAdmin && !value.school_id && schools.length > 1) }, c.id))] }) }))] }));
}
function ClassChecks({ schoolId, picked, setPicked }) {
    const { t } = useT();
    const { classes } = useScope();
    const list = classes.filter((c) => c.school_id === schoolId);
    if (!schoolId)
        return _jsx("p", { className: "text-xs text-slate-500", children: t("select_school") });
    if (!list.length)
        return _jsx("p", { className: "text-xs text-slate-500", children: t("no_classes_yet") });
    return (_jsx("div", { className: "space-y-2 rounded-xl bg-slate-50 p-3", children: list.map((c) => (_jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", className: "h-4 w-4", checked: picked.includes(c.id), onChange: () => setPicked(picked.includes(c.id) ? picked.filter((x) => x !== c.id) : [...picked, c.id]) }), c.class_name, " ", c.section] }, c.id))) }));
}
function StaffShell({ me, portal, logout }) {
    const { t } = useT();
    const [page, setPage] = useState("dashboard"), [menu, setMenu] = useState(false), [pre, setPre] = useState(null), [legalOk, setLegalOk] = useState(false), [nk, setNk] = useState(0);
    const isAdmin = me.role === "admin";
    const sc = useLoad(() => api("my_classes"), []);
    useEffect(() => { if (page === "dashboard" || page === "schools")
        sc.reload(); }, [page]); // schools added elsewhere show up without a browser reload
    const nav = [
        ["dashboard", LayoutDashboard, t("dashboard")], ["activities", ClipboardList, t("activities")], ["leaves", CalendarDays, t("leaves")],
        ["submissions", ImageIcon, t("submissions")], ["doubts", MessageSquare, t("doubts")], ["students", Users, t("students")], ["schools", Building2, isAdmin ? t("schools_classes") : t("my_classes_nav")],
        ...(isAdmin ? [["staff", UserCog, t("staff")], ["tickets", LifeBuoy, t("tickets")]] : [["help", LifeBuoy, t("help")]]), ["notices", Bell, t("notices")],
        ...(isAdmin ? [["monitor", Activity, t("monitor")], ["backup", Database, t("backup_reset")], ["policies", ShieldCheck, t("policies")]] : []),
        ["password", KeyRound, t("change_pw")],
    ];
    const go = (p, o) => { setPre(o ?? null); setNk((k) => k + 1); setPage(p); setMenu(false); };
    const ctx = { me, classes: sc.data?.classes ?? [], schools: sc.data?.schools ?? [], reload: sc.reload, go, pre };
    const microFor = isAdmin ? undefined : { activities: "t_activities", submissions: "t_subs", students: "t_students", leaves: "t_leaves", doubts: "t_doubts", notices: "t_notices", help: "t_help" }[page];
    const sidebar = (_jsxs("div", { className: "flex h-full flex-col overflow-y-auto bg-gradient-to-b from-[#1a213e] to-[#33378f] p-4 text-white", children: [_jsxs("div", { className: "mb-6 flex items-center gap-3", children: [_jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1", children: _jsx(Mascot, { className: "h-9 w-9" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "text-base font-bold leading-tight", children: BRAND.name }), _jsx("p", { className: "text-xs font-semibold text-orange-300", children: t(portal) }), _jsxs("p", { className: "truncate text-xs text-indigo-200", children: [me.name, me.school_name ? ` · ${me.school_name}` : ""] })] })] }), _jsx("nav", { className: "flex-1 space-y-1", children: nav.map(([id, Icon, label]) => (_jsxs("button", { "data-tut": "nav-" + id, onClick: () => go(id), className: `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${page === id ? "bg-white text-[#1a213e]" : "text-indigo-100 hover:bg-white/10"}`, children: [_jsx(Icon, { className: "h-5 w-5" }), label] }, id))) }), _jsxs("button", { onClick: logout, className: "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-indigo-100 hover:bg-white/10", children: [_jsx(LogOut, { className: "h-5 w-5" }), t("logout")] })] }));
    return (_jsx(TutProvider, { uid: String(me.id ?? me.username), main: isAdmin ? undefined : "teacher", ready: isAdmin ? false : legalOk, children: _jsxs("div", { className: "min-h-screen brand-bg lg:pl-64", children: [_jsx("aside", { className: "fixed inset-y-0 left-0 hidden w-64 lg:block", children: sidebar }), menu && _jsx("div", { className: "fixed inset-0 z-40 lg:hidden", onClick: () => setMenu(false), children: _jsx("div", { className: "h-full w-64", onClick: (e) => e.stopPropagation(), children: sidebar }) }), _jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3", children: [_jsx("button", { "data-tut": "menu-btn", className: "rounded-lg p-1 lg:hidden", onClick: () => setMenu(true), "aria-label": "menu", children: _jsx(Menu, { className: "h-6 w-6" }) }), _jsxs("h1", { className: "flex min-w-0 items-center gap-2 text-base font-semibold text-[#1a213e]", children: [_jsx(Mascot, { className: "h-7 w-7 lg:hidden" }), _jsx("span", { className: "truncate", children: nav.find((n) => n[0] === page)?.[2] })] }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(NotificationBell, { role: "staff", onOpen: (n) => { if (n.kind === "doubt")
                                        go("doubts");
                                    else if (n.kind === "leave")
                                        go("leaves");
                                    else if (n.kind === "ticket")
                                        go(isAdmin ? "tickets" : "help");
                                    else if (n.kind === "class")
                                        go("schools");
                                    else if (n.kind === "notice")
                                        go("notices"); } }), !isAdmin && _jsx(TutBtnC, { tid: "teacher" }), _jsx(LangSwitch, {})] })] }), _jsx(NotifyGate, {}), _jsxs("main", { "data-tut": "page", className: "mx-auto max-w-6xl space-y-4 p-4", children: [microFor && _jsx(Micro, { id: microFor }, page), page === "dashboard" && !isAdmin && _jsx(WelcomeBarC, { portal: "teacher", tid: "teacher" }), sc.loading && !sc.data ? _jsx(Spinner, {}) : sc.err ? _jsx(ErrorBox, { msg: sc.err, retry: sc.reload }) : (_jsxs(ScopeCtx.Provider, { value: ctx, children: [!isAdmin && ctx.classes.length === 0 && _jsx("p", { className: "rounded-xl bg-amber-50 p-3 text-sm text-amber-800", children: t("no_class_access") }), page === "dashboard" && _jsx(DashboardPage, {}), page === "activities" && _jsx(ActivitiesAdmin, {}), page === "leaves" && _jsx(LeavesPage, {}), page === "submissions" && _jsx(SubmissionsPage, {}, nk), page === "doubts" && _jsx(DoubtsPage, {}), page === "students" && _jsx(StudentsPage, { isAdmin: isAdmin }), page === "schools" && _jsx(SchoolsPage, {}), page === "staff" && isAdmin && _jsx(StaffPage, {}), page === "tickets" && isAdmin && _jsx(AdminTickets, {}), page === "notices" && _jsx(NoticesPage, {}), page === "monitor" && isAdmin && _jsx(MonitorPage, {}), page === "backup" && isAdmin && _jsx(BackupPage, {}), page === "policies" && isAdmin && _jsx(PoliciesPage, {}), page === "help" && !isAdmin && _jsx(HelpTab, { role: "staff" }), page === "password" && _jsx(ChangePassword, { role: "staff", onDone: () => { } })] }))] }), !isAdmin && _jsx(LegalGate, { role: "staff", onCleared: () => setLegalOk(true), onLogout: logout })] }) }));
}
function StatCard({ label, n, Icon, tone = "blue" }) {
    const chip = { blue: "bg-indigo-50 text-indigo-600", pink: "bg-rose-50 text-rose-600", emerald: "bg-emerald-50 text-emerald-600", amber: "bg-amber-50 text-amber-600", violet: "bg-violet-50 text-violet-600" }[tone];
    return (_jsxs("div", { "data-testid": "stat-card", className: "td-up flex h-full flex-col justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200", children: [_jsx("div", { className: `mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${chip}`, children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-3xl font-bold leading-none text-[#1a213e]", children: n ?? 0 }), _jsx("p", { className: "mt-1 text-sm text-slate-500", children: label })] })] }));
}
function DashboardPage() {
    const { t } = useT();
    const { me, schools } = useScope();
    const isAdmin = me?.role === "admin";
    const [school, setSchool] = useState("");
    const { data, loading, err, reload } = useLoad(() => api("dashboard", school ? { school_id: school } : {}), [school]);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const male = data.students_male ?? 0, female = data.students_female ?? 0, rest = Math.max(0, (data.students ?? 0) - male - female);
    const photo = data.students_photo ?? 0, nophoto = Math.max(0, (data.students ?? 0) - photo);
    const g = (k) => data[k] ?? 0;
    return (_jsxs("div", { className: "space-y-4", children: [isAdmin && (_jsx("div", { className: "max-w-xs", children: _jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: school, onChange: (e) => setSchool(e.target.value), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }) })), _jsxs("div", { className: "grid grid-cols-2 gap-4 lg:grid-cols-4", children: [_jsx(StatCard, { label: t("tot_students"), n: data.students, Icon: Users }), _jsx(StatCard, { label: t("boys"), n: male, Icon: User, tone: "blue" }), _jsx(StatCard, { label: t("girls"), n: female, Icon: User, tone: "pink" }), _jsx(StatCard, { label: t("others"), n: rest, Icon: User, tone: "violet" }), isAdmin && _jsx(StatCard, { label: t("tot_schools"), n: data.schools, Icon: Building2, tone: "emerald" }), isAdmin && _jsx(StatCard, { label: t("tot_classes"), n: data.classes, Icon: ClipboardList, tone: "amber" }), isAdmin && _jsx(StatCard, { label: t("tot_teachers"), n: data.teachers, Icon: UserCog, tone: "emerald" }), isAdmin && _jsx(StatCard, { label: t("open_tk"), n: data.open_tickets, Icon: LifeBuoy, tone: "amber" }), _jsx(StatCard, { label: t("tot_leaves"), n: data.leaves, Icon: CalendarDays }), _jsx(StatCard, { label: t("tot_acts"), n: data.activities, Icon: ClipboardList, tone: "emerald" }), _jsx(StatCard, { label: t("tot_subs"), n: data.submissions, Icon: ImageIcon, tone: "violet" })] }), _jsxs("div", { "data-tut": "bars", className: "grid gap-4 md:grid-cols-2", children: [_jsx(BarCard, { title: t("gender"), parts: [{ label: t("g_male"), n: male, c: "bg-indigo-600" }, { label: t("g_female"), n: female, c: "bg-pink-500" }, { label: t("others"), n: rest, c: "bg-violet-400" }] }), _jsx(BarCard, { title: t("bar_acts"), parts: [{ label: t("st_published"), n: g("act_published"), c: "bg-emerald-500" }, { label: t("st_draft"), n: g("act_draft"), c: "bg-slate-400" }, { label: t("st_completed"), n: g("act_completed"), c: "bg-sky-500" }, { label: t("st_closed"), n: g("act_closed"), c: "bg-amber-500" }, { label: t("st_archived"), n: g("act_archived"), c: "bg-slate-300" }] }), _jsx(BarCard, { title: t("bar_subs"), parts: [{ label: t("on_time"), n: g("subs_ontime"), c: "bg-emerald-500" }, { label: t("late"), n: g("subs_late"), c: "bg-rose-500" }] }), _jsx(BarCard, { title: t("bar_leaves"), parts: [{ label: t("l_now"), n: g("leaves_now"), c: "bg-orange-500" }, { label: t("l_up"), n: g("leaves_upcoming"), c: "bg-indigo-500" }, { label: t("l_past"), n: g("leaves_past"), c: "bg-slate-400" }] }), _jsx(BarCard, { title: t("bar_doubts"), parts: [{ label: t("d_open"), n: g("doubts_open"), c: "bg-amber-500" }, { label: t("d_answered"), n: g("doubts_answered"), c: "bg-sky-500" }, { label: t("d_resolved"), n: g("doubts_resolved"), c: "bg-emerald-500" }] }), _jsx(BarCard, { title: t("bar_photos"), parts: [{ label: t("p_yes"), n: photo, c: "bg-teal-500" }, { label: t("p_no"), n: nophoto, c: "bg-slate-300" }] }), isAdmin && _jsx(BarCard, { title: t("bar_tickets"), parts: [{ label: t("s_open"), n: g("tickets_open"), c: "bg-amber-500" }, { label: t("s_in_progress"), n: g("tickets_in_progress"), c: "bg-sky-500" }, { label: t("s_resolved"), n: g("tickets_resolved"), c: "bg-emerald-500" }, { label: t("s_closed"), n: g("tickets_closed"), c: "bg-slate-400" }] })] })] }));
}
const AS_TONE = { draft: "slate", published: "green", completed: "blue", closed: "amber", archived: "slate" };
function ActivitiesAdmin() {
    const { t } = useT();
    const { me, schools, go } = useScope();
    const [scope, setScope] = useState({ school_id: "", class_id: "" });
    const { data, loading, err, reload } = useLoad(() => api("activities_list", scope), [scope.school_id, scope.class_id]);
    const [edit, setEdit] = useState(null), [showArch, setShowArch] = useState(false);
    const withSchool = me?.role === "admin" && schools.length > 1;
    const setStatus = async (a, status, msg) => {
        if (msg && !window.confirm(msg))
            return;
        try {
            await api("set_activity_status", { id: a.id, status });
            notify(t("saved"));
            reload();
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    const notifyPend = async (a) => {
        if (!window.confirm(t("notify_pending_n").replace("{n}", String(Math.max(0, (a.class_total ?? 0) - (a.submission_count ?? 0)))) + "?"))
            return;
        try {
            const r = await api("notify_pending", { activity_id: a.id });
            notify(fillT(t("notified_n"), { n: r.notified ?? 0 }));
        }
        catch (x) {
            notify(x.message, "err");
        }
    };
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = (data?.activities ?? []).filter((a) => showArch || a.status !== "archived");
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 [&>*]:self-end", children: [_jsxs(Btn, { "data-tut": "new-activity", onClick: () => setEdit({}), className: "mb-px", children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_act")] }), _jsx(ScopePicker, { value: scope, onChange: setScope }), _jsxs("label", { className: "flex items-center gap-2 pb-3 text-sm text-slate-600", children: [_jsx("input", { type: "checkbox", checked: showArch, onChange: (e) => setShowArch(e.target.checked) }), t("show_archived")] })] }), !list.length ? _jsx(Empty, { text: t("no_activities") }) : (_jsx("div", { className: "grid items-stretch gap-4 md:grid-cols-2", children: list.map((a) => (_jsxs(Card, { className: "td-up flex h-full flex-col", children: [_jsxs("div", { className: "mb-2 flex min-h-[28px] items-start justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: AS_TONE[a.status] ?? "slate", children: t("st_" + a.status) }), _jsxs(Chip, { tone: "blue", children: [a.submission_count, " ", t("submissions")] }), a.allow_resubmit && _jsx(Chip, { tone: "slate", children: "\u21BB" }), !a.can_edit && _jsx(Chip, { tone: "amber", children: t("locked") })] }), _jsx(Kebab, { items: [
                                        { label: t("view_subs"), Icon: ImageIcon, onClick: () => go("submissions", { activity_id: a.id }) },
                                        { label: t("notify_pending_n").replace("{n}", String(Math.max(0, (a.class_total ?? 0) - (a.submission_count ?? 0)))), Icon: Bell, onClick: () => notifyPend(a), hidden: !(a.status === "published" && (a.class_total ?? 0) > (a.submission_count ?? 0)) },
                                        { label: t("edit"), onClick: () => setEdit(a), hidden: !a.can_edit },
                                        { label: t("publish"), onClick: () => setStatus(a, "published"), hidden: !(a.can_edit && a.status === "draft") },
                                        { label: t("complete_act"), onClick: () => setStatus(a, "completed"), hidden: !(a.can_edit && a.status === "published") },
                                        { label: t("close_act"), onClick: () => setStatus(a, "closed", t("confirm_close")), hidden: !(a.can_edit && a.status === "published") },
                                        { label: t("reopen"), onClick: () => setStatus(a, "published"), hidden: !(a.can_edit && (a.status === "closed" || a.status === "completed")) },
                                        { label: t("reopen"), onClick: () => setStatus(a, "closed"), hidden: !(a.can_edit && a.status === "archived" && me?.role === "admin") },
                                        { label: t("archive"), onClick: () => setStatus(a, "archived", t("confirm_archive")), hidden: !(a.can_edit && a.status !== "archived") },
                                        { label: t("delete"), del: { kind: "activity", id: a.id, label: a.title, onDone: reload } },
                                    ] })] }), _jsxs("div", { "data-testid": "act-open", role: "button", tabIndex: 0, className: "cursor-pointer", onClick: (e) => { if (!e.target.closest("a"))
                                go("submissions", { activity_id: a.id }); }, onKeyDown: (e) => { if (e.key === "Enter")
                                go("submissions", { activity_id: a.id }); }, children: [_jsx("h3", { "data-tut": "act-title", className: "text-base font-semibold leading-snug text-[#1a213e]", children: a.title }), _jsx(Txt, { className: "mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600", text: a.description }), (a.class_total ?? 0) > 0 && (_jsxs("div", { "data-tut": "act-count", className: "mt-3", children: [_jsx("p", { "data-testid": "mini-progress", className: "mb-1 text-xs text-slate-600", children: fillT(t("submitted_of"), { a: a.submission_count ?? 0, b: a.class_total }) }), _jsx(ProgBar, { pct: Math.round(((a.submission_count ?? 0) / a.class_total) * 100) })] }))] }), _jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: (a.classes ?? []).map((c) => _jsx(Chip, { tone: "slate", children: classLabel(c, withSchool) }, c.id)) }), (a.siblings ?? []).length > 0 && _jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500", children: [t("other_classes"), ": ", a.siblings.map((x) => _jsxs(Chip, { tone: AS_TONE[x.status] ?? "slate", children: [x.label, " \u00B7 ", t("st_" + x.status)] }, x.id))] }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.start_at ? ` · ${t("starts")}: ${fmtDT(a.start_at)}` : "", a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] })] }, a.id))) })), edit && _jsx(ActivityForm, { a: edit, onClose: () => setEdit(null), onSaved: () => { setEdit(null); reload(); } })] }));
}
function ActivityForm({ a, onClose, onSaved }) {
    const { t } = useT();
    const { me, classes, schools } = useScope();
    const [f, setF] = useState({ title: a.title ?? "", description: a.description ?? "", instructions: a.instructions ?? "", deadline: toLocalInput(a.deadline), start_at: toLocalInput(a.start_at), allow_resubmit: !!a.allow_resubmit, required_images: a.required_images ?? 1 });
    const [picked, setPicked] = useState(a.class_ids ?? (classes.length === 1 ? [classes[0].id] : []));
    const [file, setFile] = useState(null), [ferr, setFerr] = useState(null), [removeRef, setRemoveRef] = useState(false);
    const [pct, setPct] = useState(0), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const withSchool = me?.role === "admin" && schools.length > 1;
    const pick = (x_) => { const x = fixType(x_); setFile(x); setFerr(x ? checkFile(x, REF_TYPES, 10) : null); setErr(""); };
    const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
    const go = async (e, asDraft = false) => {
        e.preventDefault();
        setErr("");
        if (!picked.length)
            return setErr(t("pick_one_class"));
        if (f.start_at && f.deadline && f.deadline < f.start_at)
            return setErr("Deadline cannot be before the start date.");
        if (ferr)
            return setErr(ferr);
        setBusy(true);
        try {
            let reference_file_path;
            if (file)
                reference_file_path = await uploadFile("reference", file, file.name, "staff", setPct);
            await api("save_activity", { id: a.id, ...f, class_ids: picked, status: asDraft ? "draft" : undefined, deadline: f.deadline ? new Date(f.deadline + ":00+05:30").toISOString() : null, start_at: f.start_at ? new Date(f.start_at + ":00+05:30").toISOString() : null, reference_file_path, reference_file_name: file?.name, remove_reference: removeRef });
            notify(t("saved"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: a.id ? t("edit") : t("new_act"), onClose: onClose, children: _jsxs("form", { onSubmit: (e) => go(e), className: "space-y-4", children: [!a.id && _jsx(Micro, { id: "t_newact", delay: 800 }), _jsxs("div", { "data-tut": "f-title", className: "space-y-4", children: [_jsx(Field, { label: t("title"), children: _jsx("input", { className: inp, value: f.title, maxLength: 150, onChange: (e) => setF({ ...f, title: e.target.value }), required: true, minLength: 3 }) }), _jsxs(Field, { label: t("description"), children: [_jsx("textarea", { className: inp, rows: 3, value: f.description, onChange: (e) => setF({ ...f, description: e.target.value }), required: true }), _jsx(LinkHint, {})] })] }), _jsx(Field, { label: `${t("instructions")} (${t("optional")})`, children: _jsx("textarea", { className: inp, rows: 3, value: f.instructions, onChange: (e) => setF({ ...f, instructions: e.target.value }) }) }), !a.id && _jsx("div", { "data-tut": "f-classes", children: _jsx(Field, { label: t("send_to"), hint: t("separate_note"), children: _jsxs("div", { className: "max-h-48 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3", children: [classes.map((c) => (_jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", className: "h-4 w-4", checked: picked.includes(c.id), onChange: () => toggle(c.id) }), classLabel(c, withSchool)] }, c.id))), !classes.length && _jsx("p", { className: "text-xs text-slate-500", children: t("no_classes_yet") })] }) }) }), a.id && _jsx("p", { className: "rounded-xl bg-slate-50 p-3 text-sm text-slate-600", children: (a.classes ?? []).map((c) => classLabel(c, withSchool)).join(", ") }), _jsxs("div", { "data-tut": "f-dates", className: "space-y-4", children: [_jsx(Field, { label: `${t("start_date")} (IST)`, children: _jsx("input", { type: "datetime-local", className: inp, value: f.start_at, onChange: (e) => setF({ ...f, start_at: e.target.value }) }) }), _jsx(Field, { label: `${t("deadline")} (${t("optional")}) (IST)`, children: _jsx("input", { type: "datetime-local", className: inp, value: f.deadline, onChange: (e) => setF({ ...f, deadline: e.target.value }) }) })] }), _jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", checked: f.allow_resubmit, onChange: (e) => setF({ ...f, allow_resubmit: e.target.checked }), className: "h-4 w-4" }), t("allow_resub")] }), _jsx("div", { "data-tut": "f-images", children: _jsx(Field, { label: t("req_imgs"), children: _jsx("input", { "data-testid": "req-images", type: "number", min: 1, max: 10, className: inp, value: f.required_images, onChange: (e) => setF({ ...f, required_images: Math.max(1, Math.min(10, Number(e.target.value) || 1)) }) }) }) }), _jsx(FilePick, { label: `${t("reference")} (${t("optional")})`, hint: "JPG, PNG, WEBP, PDF, DOCX \u00B7 max 10 MB", accept: REF_TYPES.join(","), onPick: pick, file: file, error: ferr }), a.reference_url && !file && _jsxs("label", { className: "flex items-center gap-2 text-sm text-slate-600", children: [_jsx("input", { type: "checkbox", checked: removeRef, onChange: (e) => setRemoveRef(e.target.checked) }), "Remove current file (", a.reference_file_name, ")"] }), busy && file && _jsx(Progress, { pct: pct }), _jsx(Err, { msg: err }), _jsxs("div", { "data-tut": "f-publish", className: "flex flex-wrap gap-3", children: [_jsx(Btn, { type: "submit", busy: busy, className: "flex-1", children: a.id ? t("save") : t("publish") }), !a.id && _jsx(Btn, { type: "button", variant: "ghost", disabled: busy, onClick: (e) => go(e, true), children: t("save_draft") }), _jsx(Btn, { type: "button", variant: "ghost", onClick: onClose, children: t("cancel") })] })] }) }));
}
function Filters({ onApply, children }) {
    const { t } = useT();
    const [q, setQ] = useState("");
    return (_jsxs("form", { onSubmit: (e) => { e.preventDefault(); onApply(q); }, className: "flex flex-wrap items-end gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200", children: [_jsxs("div", { className: "relative min-w-[200px] flex-1", children: [_jsx(Search, { className: "absolute left-3 top-3.5 h-4 w-4 text-slate-400" }), _jsx("input", { className: `${inp} pl-9`, placeholder: t("search"), value: q, onChange: (e) => setQ(e.target.value) })] }), children, _jsx(Btn, { type: "submit", children: t("apply") })] }));
}
const pad2 = (n) => String(n).padStart(2, "0");
const isoDay = (y, m, d) => `${y}-${pad2(m + 1)}-${pad2(d)}`;
function LeavesPage() {
    const { t } = useT();
    const now = new Date();
    const todayIso = isoDay(now.getFullYear(), now.getMonth(), now.getDate());
    const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() });
    const [selDate, setSelDate] = useState(todayIso);
    const [scope, setScope] = useState({ school_id: "", class_id: "" });
    const [q, setQ] = useState(""), [qApplied, setQApplied] = useState("");
    const [sel, setSel] = useState(null);
    const last = new Date(ym.y, ym.m + 1, 0).getDate();
    const from = isoDay(ym.y, ym.m, 1), to = isoDay(ym.y, ym.m, last);
    const { data, loading, err, reload } = useLoad(() => api("leaves_list", { from, to, q: qApplied, school_id: scope.school_id, class_id: scope.class_id }), [from, qApplied, scope.school_id, scope.class_id]);
    const list = data?.leaves ?? [];
    const days = Array.from({ length: last }, (_, i) => i + 1);
    const countOn = (iso) => list.filter((l) => l.leave_start_date <= iso && l.leave_end_date >= iso).length;
    const dayList = list.filter((l) => l.leave_start_date <= selDate && l.leave_end_date >= selDate);
    const stripRef = useRef(null);
    useEffect(() => {
        const el = stripRef.current?.querySelector('[data-sel="1"]');
        if (el && stripRef.current)
            stripRef.current.scrollTo({ left: el.offsetLeft - stripRef.current.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }, [selDate, ym.y, ym.m]);
    const shift = (delta) => {
        const d = new Date(ym.y, ym.m + delta, 1);
        setYm({ y: d.getFullYear(), m: d.getMonth() });
        setSelDate(isoDay(d.getFullYear(), d.getMonth(), 1));
    };
    const goToday = () => { setYm({ y: now.getFullYear(), m: now.getMonth() }); setSelDate(todayIso); };
    const monthLabel = new Date(ym.y, ym.m, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    return (_jsxs(_Fragment, { children: [_jsxs("form", { onSubmit: (e) => { e.preventDefault(); setQApplied(q.trim()); }, className: "flex flex-wrap items-end gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200", children: [_jsxs("div", { className: "relative min-w-[200px] flex-1", children: [_jsx(Search, { className: "absolute left-3 top-3.5 h-4 w-4 text-slate-400" }), _jsx("input", { className: `${inp} pl-9`, placeholder: t("search"), value: q, onChange: (e) => setQ(e.target.value) })] }), _jsx(ScopePicker, { value: scope, onChange: setScope }), _jsx(Btn, { type: "submit", children: t("apply") })] }), _jsxs(Card, { children: [_jsxs("div", { className: "mb-3 flex items-center justify-between gap-2", children: [_jsx("button", { type: "button", onClick: () => shift(-1), "aria-label": "previous month", className: "rounded-full p-2 hover:bg-slate-100", children: _jsx(ChevronLeft, { className: "h-5 w-5" }) }), _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "font-semibold text-[#1a213e]", children: monthLabel }), _jsx("button", { type: "button", onClick: goToday, className: "text-xs text-indigo-800 underline", children: t("today") })] }), _jsx("button", { type: "button", onClick: () => shift(1), "aria-label": "next month", className: "rounded-full p-2 hover:bg-slate-100", children: _jsx(ChevronRight, { className: "h-5 w-5" }) })] }), _jsx("div", { ref: stripRef, className: "relative flex gap-2 overflow-x-auto pb-2", children: days.map((d) => {
                            const iso = isoDay(ym.y, ym.m, d), n = countOn(iso), on = iso === selDate;
                            const wd = new Date(ym.y, ym.m, d).toLocaleDateString("en-IN", { weekday: "short" });
                            return (_jsxs("button", { type: "button", "data-sel": on ? "1" : "0", onClick: () => setSelDate(iso), className: `flex min-w-[56px] shrink-0 flex-col items-center rounded-2xl px-2 py-2 text-sm ring-1 ${on ? "bg-[#4f52e1] text-white ring-[#4f52e1]" : iso === todayIso ? "bg-indigo-50 text-indigo-900 ring-indigo-300" : "bg-white text-slate-700 ring-slate-200"}`, children: [_jsx("span", { className: "text-[11px] opacity-80", children: wd }), _jsx("span", { className: "text-lg font-semibold", children: d }), _jsx("span", { className: `mt-1 min-w-[22px] rounded-full px-1.5 text-[11px] font-semibold ${n ? (on ? "bg-white text-[#1a213e]" : "bg-amber-100 text-amber-800") : "opacity-0"}`, children: n })] }, d));
                        }) })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [_jsxs("p", { className: "text-sm font-semibold text-slate-700", children: [dayList.length, " ", t("apps_on"), " ", fmtD(selDate)] }), list.length > 0 && _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", onClick: () => exportCsv(`leaves_${from.slice(0, 7)}.csv`, ["Student", "Father", "Roll", "School", "Class", "Section", "From", "To", "Subject", "Reason", "Submitted at"], list.map((l) => [l.student_name_snapshot, l.father_name_snapshot, l.roll_number_snapshot, l.school_snapshot, l.class_snapshot, l.section_snapshot, l.leave_start_date, l.leave_end_date, l.subject, l.reason, l.submitted_at])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] })] }), loading && !data ? _jsx(Spinner, {}) : err ? _jsx(ErrorBox, { msg: err, retry: reload }) : !dayList.length ? _jsx(Empty, { text: t("no_leaves_day") }) : dayList.map((l) => (_jsxs("button", { type: "button", onClick: () => setSel(l), className: "flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-slate-200 hover:ring-indigo-400", children: [_jsx(Avatar, { url: l.photo_url, name: l.student_name_snapshot, size: 44 }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("p", { className: "truncate font-semibold", children: [l.student_name_snapshot, " ", _jsxs("span", { className: "font-normal text-slate-500", children: ["\u00B7 ", t("roll"), " ", l.roll_number_snapshot] })] }), _jsx("p", { className: "truncate text-sm text-slate-600", children: l.subject }), _jsxs("p", { className: "truncate text-xs text-slate-500", children: [l.school_snapshot ? l.school_snapshot + " · " : "", l.class_snapshot, " ", l.section_snapshot, " \u00B7 ", fmtD(l.leave_start_date), " \u2192 ", fmtD(l.leave_end_date)] })] })] }, l.id))), sel && (_jsx(Modal, { title: sel.subject, onClose: () => setSel(null), wide: true, children: _jsxs("div", { className: "space-y-4 text-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Avatar, { url: sel.photo_url, name: sel.student_name_snapshot, size: 56 }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: sel.student_name_snapshot }), _jsx("p", { className: "text-slate-500", children: sel.father_name_snapshot })] })] }), _jsx("dl", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [[t("school"), sel.school_snapshot ?? "-"], [t("class"), `${sel.class_snapshot} ${sel.section_snapshot}`], [t("roll"), sel.roll_number_snapshot], [t("epid"), sel.e_punjab_id_snapshot], [t("mobile"), sel.mobile_number ?? "-"], [t("start"), fmtD(sel.leave_start_date)], [t("end"), fmtD(sel.leave_end_date)], [t("submitted_on"), fmtDT(sel.submitted_at)], [t("app_id"), "#" + String(sel.id).slice(0, 8).toUpperCase()]].map(([k, v]) => (_jsxs("div", { children: [_jsx("dt", { className: "text-slate-500", children: k }), _jsx("dd", { className: "font-medium", children: v })] }, k))) }), _jsxs("div", { children: [_jsx("p", { className: "text-slate-500", children: t("reason") }), _jsx(Txt, { text: sel.reason })] }), _jsx("div", { className: "flex justify-end", children: _jsx(Kebab, { items: [{ label: t("delete"), del: { kind: "leave", id: sel.id, label: `${sel.student_name_snapshot} · ${sel.subject}`, onDone: () => { setSel(null); reload(); } } }] }) }), sel.attachment_url && (_jsxs("div", { className: "space-y-2", children: [/\.(jpg|png|webp)$/i.test(sel.attachment_path) && _jsx("img", { src: sel.attachment_url, alt: "", className: "max-h-96 rounded-xl" }), _jsxs("div", { className: "flex gap-3", children: [_jsxs("a", { className: "inline-flex items-center gap-2 text-indigo-800 underline", href: sel.attachment_url, target: "_blank", rel: "noreferrer", children: [_jsx(FileText, { className: "h-4 w-4" }), t("view")] }), _jsxs("button", { className: "inline-flex items-center gap-2 text-indigo-800 underline", onClick: () => saveAs(sel.attachment_url, safeName(`leave_${sel.roll_number_snapshot}_${sel.student_name_snapshot}`) + "." + extOf(sel.attachment_path)), children: [_jsx(Download, { className: "h-4 w-4" }), t("download")] })] })] }))] }) }))] }));
}
function SubmissionsPage() {
    const { t } = useT();
    const { pre } = useScope();
    const [scope, setScope] = useState({ school_id: "", class_id: "" });
    const acts = useLoad(() => api("activities_list", scope), [scope.school_id, scope.class_id]);
    const [flt, setFlt] = useState({ q: "", activity_id: pre?.activity_id ?? "" }), [actId, setActId] = useState(pre?.activity_id ?? ""), [sel, setSel] = useState(null), [zipBusy, setZipBusy] = useState(false);
    const { data, loading, err, reload } = useLoad(() => api("submissions_list", { ...flt, school_id: scope.school_id, class_id: scope.class_id }), [flt, scope.school_id, scope.class_id]);
    const list = data?.submissions ?? [];
    const fname = (s) => safeName(`${s.class_snapshot ?? ""}${s.section_snapshot ?? ""}_${s.roll_number_snapshot}_${s.student_name_snapshot}_${s.activity_title}`) + "." + extOf(s.screenshot_path);
    const zip = async () => {
        setZipBusy(true);
        try {
            const files = [], used = new Set();
            for (const s of list) {
                if (!s.screenshot_url)
                    continue;
                const buf = new Uint8Array(await (await fetch(s.screenshot_url)).arrayBuffer());
                let name = fname(s), i = 1;
                while (used.has(name))
                    name = fname(s).replace(/(\.\w+)$/, `_${i++}$1`);
                used.add(name);
                files.push({ name, data: buf });
            }
            const url = URL.createObjectURL(makeZip(files)), a = document.createElement("a");
            a.href = url;
            a.download = "screenshots.zip";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
        }
        catch {
            notify("Could not create ZIP.", "err");
        }
        finally {
            setZipBusy(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsxs(Filters, { onApply: (q) => setFlt({ q, activity_id: actId }), children: [_jsx(ScopePicker, { value: scope, onChange: (v) => { setScope(v); setActId(""); setFlt((f) => ({ ...f, activity_id: "" })); } }), _jsx("div", { "data-tut": "sub-activity", children: _jsx(Field, { label: t("activities"), children: _jsxs("select", { className: inp, value: actId, onChange: (e) => setActId(e.target.value), children: [_jsx("option", { value: "", children: t("all_acts") }), (acts.data?.activities ?? []).map((a) => _jsx("option", { value: a.id, children: a.title }, a.id))] }) }) })] }), flt.activity_id && _jsx(SubmitProgress, { id: flt.activity_id }, flt.activity_id + ":" + (data ? list.length : "x")), list.length > 0 && _jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [_jsxs(Btn, { variant: "ghost", onClick: () => exportCsv("submissions.csv", ["Student", "Roll", "School", "Class", "Section", "Activity", "Submitted at", "Late"], list.map((x) => [x.student_name_snapshot, x.roll_number_snapshot, x.school_snapshot, x.class_snapshot, x.section_snapshot, x.activity_title, x.submitted_at, x.is_late ? "yes" : "no"])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] }), _jsxs(Btn, { variant: "ghost", busy: zipBusy, onClick: zip, children: [_jsx(Download, { className: "h-4 w-4" }), t("download_zip"), " (", list.length, ")"] })] }), loading && !data ? _jsx(Spinner, {}) : err ? _jsx(ErrorBox, { msg: err, retry: reload }) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4", children: list.map((s) => (_jsxs("button", { onClick: () => setSel(s), className: "overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200 hover:ring-indigo-400", children: [s.screenshot_url ? _jsx("img", { src: s.screenshot_url, alt: "", loading: "lazy", className: "aspect-[4/3] w-full bg-slate-100 object-cover" }) : _jsx("div", { className: "aspect-[4/3] bg-slate-100" }), _jsxs("div", { className: "space-y-1 p-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Avatar, { url: s.photo_url, name: s.student_name_snapshot, size: 24 }), _jsx("p", { className: "truncate text-sm font-semibold", children: s.student_name_snapshot })] }), _jsxs("p", { className: "truncate text-xs text-slate-500", children: [s.class_snapshot, " ", s.section_snapshot, " \u00B7 ", t("roll"), " ", s.roll_number_snapshot, " \u00B7 ", s.activity_title] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-xs text-slate-400", children: fmtDT(s.submitted_at) }), s.is_late && _jsx(Chip, { tone: "red", children: t("late") }), (s.extra_urls?.length ?? 0) > 0 && _jsxs(Chip, { tone: "blue", children: [1 + s.extra_urls.length, " img"] })] })] })] }, s.id))) })), sel && (_jsx(Modal, { title: sel.student_name_snapshot, onClose: () => setSel(null), wide: true, children: _jsxs("div", { className: "space-y-3 text-sm", children: [sel.screenshot_url && _jsx("img", { src: sel.screenshot_url, alt: "", className: "mx-auto max-h-[60vh] rounded-xl" }), (sel.extra_urls ?? []).map((u, k) => _jsx("img", { src: u, alt: "", className: "mx-auto max-h-[60vh] rounded-xl" }, k)), _jsxs("p", { className: "text-slate-600", children: [sel.activity_title, " \u00B7 ", sel.school_snapshot ? sel.school_snapshot + " · " : "", sel.class_snapshot, " ", sel.section_snapshot, " \u00B7 ", t("roll"), " ", sel.roll_number_snapshot, " \u00B7 ", t("epid"), " ", sel.e_punjab_id_snapshot, " \u00B7 ", sel.father_name, " \u00B7 ", sel.mobile_number] }), _jsxs("p", { children: [fmtDT(sel.submitted_at), " ", sel.is_late && _jsx(Chip, { tone: "red", children: t("late") })] }), sel.description && _jsx(Txt, { className: "rounded-xl bg-slate-50 p-3", text: sel.description }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [sel.screenshot_url && _jsxs(Btn, { onClick: async () => { await saveAs(sel.screenshot_url, fname(sel)); for (let k = 0; k < (sel.extra_urls ?? []).length; k++)
                                        await saveAs(sel.extra_urls[k], fname(sel).replace(/(\.\w+)$/, `_${k + 2}$1`)); }, children: [_jsx(Download, { className: "h-4 w-4" }), t("download")] }), _jsx(Kebab, { items: [{ label: t("delete"), del: { kind: "submission", id: sel.id, label: `${sel.student_name_snapshot} · ${sel.activity_title}`, onDone: () => { setSel(null); reload(); } } }] })] })] }) }))] }));
}
const uniq = (a) => [...new Set(a)].sort((x, y) => x.localeCompare(y, undefined, { numeric: true }));
function StudentsPage({ isAdmin }) {
    const { t } = useT();
    const { schools, classes } = useScope();
    const blank = { school_id: "", class_name: "", section: "", gender: "" };
    const [fl, setFl] = useState(blank), [q, setQ] = useState(""), [pg, setPg] = useState(1);
    const { data, loading, err, reload } = useLoad(() => api("students_list", { school_id: fl.school_id || undefined, class_name: fl.class_name || undefined, section: fl.section || undefined, gender: fl.gender || undefined }), [fl.school_id, fl.class_name, fl.section, fl.gender]);
    const [form, setForm] = useState(null), [bulk, setBulk] = useState(false), [photo, setPhoto] = useState(null);
    const act = async (fn) => { try {
        await fn();
        notify(t("saved"));
        reload();
    }
    catch (x) {
        notify(x.message, "err");
    } };
    const inSchool = classes.filter((c) => !fl.school_id || c.school_id === fl.school_id);
    const classNames = uniq(inSchool.map((c) => c.class_name));
    const sections = uniq(inSchool.filter((c) => !fl.class_name || c.class_name === fl.class_name).map((c) => c.section));
    const PER = 25;
    const s = q.trim().toLowerCase();
    const showSchool = isAdmin && schools.length > 1;
    const list = (data?.students ?? [])
        .filter((x) => !s || `${x.student_name} ${x.roll_number} ${x.e_punjab_id}`.toLowerCase().includes(s))
        .sort((a, b) => `${a.school_name} ${a.class_name} ${a.section}`.localeCompare(`${b.school_name} ${b.class_name} ${b.section}`, undefined, { numeric: true }) || a.roll_number - b.roll_number);
    const pages = Math.max(1, Math.ceil(list.length / PER)), cur = Math.min(pg, pages);
    const shown = list.slice((cur - 1) * PER, cur * PER);
    const dirty = !!(q || fl.school_id || fl.class_name || fl.section || fl.gender);
    const sel = (k, v) => { setPg(1); setFl(k === "school_id" ? { ...fl, school_id: v, class_name: "", section: "" } : k === "class_name" ? { ...fl, class_name: v, section: "" } : { ...fl, [k]: v }); };
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const pre = classes.length === 1 || (fl.class_name && sections.length === 1) ? inSchool.find((c) => (!fl.class_name || c.class_name === fl.class_name)) : null;
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-5", children: [_jsx(Field, { label: t("search"), children: _jsx("input", { className: inp, placeholder: t("search"), value: q, onChange: (e) => { setQ(e.target.value); setPg(1); } }) }), isAdmin && schools.length > 0 && (_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => sel("school_id", e.target.value), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) })), _jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: fl.class_name, onChange: (e) => sel("class_name", e.target.value), children: [_jsx("option", { value: "", children: t("all_classes") }), classNames.map((c) => _jsx("option", { value: c, children: c }, c))] }) }), _jsx(Field, { label: t("section"), children: _jsxs("select", { className: inp, value: fl.section, onChange: (e) => sel("section", e.target.value), children: [_jsx("option", { value: "", children: t("all_sections") }), sections.map((c) => _jsx("option", { value: c, children: c }, c))] }) }), _jsx(Field, { label: t("gender"), children: _jsxs("select", { className: inp, value: fl.gender, onChange: (e) => sel("gender", e.target.value), children: [_jsx("option", { value: "", children: t("all_genders") }), GENDER_KEYS.map((g) => _jsx("option", { value: g, children: t(GKEY[g]) }, g))] }) })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Btn, { "data-tut": "add-student", onClick: () => setForm({ class_id: pre?.id ?? "", school_id: fl.school_id }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_student")] }), _jsxs(Btn, { variant: "ghost", onClick: () => setBulk(true), children: [_jsx(Upload, { className: "h-4 w-4" }), t("bulk")] }), list.length > 0 && _jsxs(Btn, { variant: "ghost", onClick: () => exportCsv("students.csv", ["Name", "Father", "School", "Class", "Section", "Roll", "Gender", "e-Punjab ID", "Mobile", "Active"], list.map((x) => [x.student_name, x.father_name, x.school_name, x.class_name, x.section, x.roll_number, x.gender, x.e_punjab_id, x.mobile_number, x.is_active ? "yes" : "no"])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] }), dirty && _jsxs(Btn, { variant: "ghost", onClick: () => { setFl(blank); setQ(""); setPg(1); }, children: [_jsx(X, { className: "h-4 w-4" }), t("reset_filters")] }), _jsxs("span", { className: "text-sm text-slate-500", children: [list.length, " ", t("students")] })] }), _jsx("p", { className: "text-xs text-slate-500", children: t("default_pw_note") }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200", children: _jsxs("table", { className: "w-full min-w-[900px] text-left text-sm", children: [_jsx("thead", { className: "bg-slate-50 text-xs uppercase text-slate-500", children: _jsx("tr", { children: [t("name"), t("father"), ...(showSchool ? [t("school")] : []), t("class"), t("section"), t("roll"), t("gender"), t("epid"), t("mobile"), ""].map((h, i) => _jsx("th", { className: "px-3 py-3", children: h }, i)) }) }), _jsx("tbody", { children: shown.map((x) => (_jsxs("tr", { className: "border-t border-slate-100", children: [_jsx("td", { className: "px-3 py-3", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Avatar, { url: x.photo_url, name: x.student_name, size: 32 }), x.student_name, !x.is_active && _jsx(Chip, { tone: "slate", children: t("inactive") })] }) }), _jsx("td", { className: "px-3 py-3", children: x.father_name }), showSchool && _jsx("td", { className: "px-3 py-3", children: x.school_name }), _jsx("td", { className: "px-3 py-3", children: x.class_name }), _jsx("td", { className: "px-3 py-3", children: x.section }), _jsx("td", { className: "px-3 py-3", children: x.roll_number }), _jsx("td", { className: "px-3 py-3", children: gLabel(t, x.gender) }), _jsx("td", { className: "px-3 py-3", children: x.e_punjab_id }), _jsx("td", { className: "px-3 py-3", children: x.mobile_number }), _jsx("td", { className: "px-3 py-3 text-right", children: _jsx(Kebab, { items: [
                                                { label: t("photo"), Icon: Camera, onClick: () => setPhoto(x) },
                                                { label: t("edit"), onClick: () => setForm(x) },
                                                { label: t("reset_pw"), onClick: () => window.confirm(t("confirm_reset")) && act(() => api("reset_student_password", { id: x.id })) },
                                                { label: t("delete"), del: { kind: "student", id: x.id, label: x.student_name, onDone: reload } },
                                            ] }) })] }, x.id))) })] }) })), pages > 1 && (_jsxs("div", { className: "flex items-center justify-center gap-3 text-sm", children: [_jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", disabled: cur <= 1, onClick: () => setPg(cur - 1), children: [_jsx(ChevronLeft, { className: "h-4 w-4" }), t("prev")] }), _jsxs("span", { children: [t("page"), " ", cur, " / ", pages] }), _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", disabled: cur >= pages, onClick: () => setPg(cur + 1), children: [t("next"), _jsx(ChevronRight, { className: "h-4 w-4" })] })] })), form && _jsx(StudentForm, { s: form, isAdmin: isAdmin, onClose: () => setForm(null), onSaved: () => { setForm(null); reload(); } }), photo && _jsx(PhotoModal, { s: photo, onClose: () => setPhoto(null), onSaved: () => { setPhoto(null); reload(); } }), bulk && _jsx(BulkModal, { defaultClass: pre?.id, onClose: () => setBulk(false), onDone: reload })] }));
}
function StudentForm({ s, isAdmin, onClose, onSaved }) {
    const { t } = useT();
    const { classes, schools } = useScope();
    const first = classes.find((c) => c.id === s.class_id);
    const [f, setF] = useState({ student_name: s.student_name ?? "", father_name: s.father_name ?? "", roll_number: s.roll_number ?? "", dob: s.dob ?? "", mobile_number: s.mobile_number ?? "", e_punjab_id: s.e_punjab_id ?? "", gender: s.gender ?? "", is_active: s.is_active !== false });
    const [schoolId, setSchoolId] = useState(first?.school_id || s.school_id || (schools.length === 1 ? schools[0].id : ""));
    const [className, setClassName] = useState(first?.class_name ?? "");
    const [classId, setClassId] = useState(s.class_id || "");
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const inSchool = classes.filter((c) => !schoolId || c.school_id === schoolId);
    const classNames = uniq(inSchool.map((c) => c.class_name));
    const secs = inSchool.filter((c) => c.class_name === className);
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (!classId)
            return setErr(t("pick_class"));
        setBusy(true);
        try {
            const body = { ...f, class_id: classId, id: s.id };
            if (!isAdmin)
                delete body.is_active;
            await api(s.id ? "update_student" : "add_student", body);
            notify(t("saved"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
    return (_jsx(Modal, { title: s.id ? t("edit") : t("add_student"), onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [isAdmin && (_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: schoolId, required: true, onChange: (e) => { setSchoolId(e.target.value); setClassName(""); setClassId(""); }, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) })), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: className, required: true, onChange: (e) => { const v = e.target.value; setClassName(v); const m = inSchool.filter((c) => c.class_name === v); setClassId(m.length === 1 ? m[0].id : ""); }, children: [_jsx("option", { value: "", children: t("select_class") }), classNames.map((c) => _jsx("option", { value: c, children: c }, c))] }) }), _jsx(Field, { label: t("section"), children: _jsxs("select", { className: inp, value: classId, required: true, onChange: (e) => setClassId(e.target.value), disabled: !className, children: [_jsx("option", { value: "", children: t("section") }), secs.map((c) => _jsx("option", { value: c.id, children: c.section }, c.id))] }) })] }), _jsx(Field, { label: t("name"), children: _jsx("input", { className: inp, value: f.student_name, onChange: set("student_name"), required: true }) }), _jsx(Field, { label: t("father"), children: _jsx("input", { className: inp, value: f.father_name, onChange: set("father_name"), required: true }) }), _jsx(GenderSelect, { value: f.gender, onChange: (v) => setF({ ...f, gender: v }) }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsx(Field, { label: t("roll"), hint: t("roll_hint"), children: _jsx("input", { className: inp, inputMode: "numeric", type: "number", min: 1, max: 999, step: 1, value: f.roll_number, onChange: set("roll_number"), required: true }) }), _jsx(Field, { label: t("dob"), children: _jsx("input", { type: "date", className: inp, value: f.dob, onChange: set("dob"), required: true }) })] }), _jsx(Field, { label: t("mobile"), children: _jsx("input", { className: inp, inputMode: "numeric", value: f.mobile_number, onChange: set("mobile_number"), required: true }) }), _jsx(Field, { label: t("epid"), children: _jsx("input", { className: inp, value: f.e_punjab_id, onChange: set("e_punjab_id"), required: true }) }), s.id && isAdmin && _jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", checked: f.is_active, onChange: (e) => setF({ ...f, is_active: e.target.checked }) }), t("active")] }), !s.id && _jsx("p", { className: "text-xs text-slate-500", children: t("default_pw_note") }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Btn, { type: "submit", busy: busy, className: "flex-1", children: t("save") }), _jsx(Btn, { type: "button", variant: "ghost", onClick: onClose, children: t("cancel") })] })] }) }));
}
function StaffPage() {
    const { t } = useT();
    const { schools, reload: reloadScope } = useScope();
    const [fl, setFl] = useState({ school_id: "", role: "" }), [q, setQ] = useState("");
    const { data, loading, err, reload } = useLoad(() => api("list_staff", { school_id: fl.school_id || undefined, role: fl.role || undefined }), [fl.school_id, fl.role]);
    const [add, setAdd] = useState(false), [access, setAccess] = useState(null), [edit, setEdit] = useState(null);
    const run = async (fn) => { try {
        await fn();
        notify(t("saved"));
        reload();
        reloadScope();
    }
    catch (x) {
        notify(x.message, "err");
    } };
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const s = q.trim().toLowerCase();
    const list = (data?.staff ?? []).filter((x) => !s || `${x.name} ${x.username}`.toLowerCase().includes(s));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-3", children: [_jsx(Field, { label: t("search"), children: _jsx("input", { className: inp, value: q, placeholder: t("search"), onChange: (e) => setQ(e.target.value) }) }), _jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => setFl({ ...fl, school_id: e.target.value }), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: fl.role, onChange: (e) => setFl({ ...fl, role: e.target.value }), children: [_jsx("option", { value: "", children: t("all_roles") }), _jsx("option", { value: "teacher", children: t("teacher") }), _jsx("option", { value: "school_admin", children: t("school_admin") }), _jsx("option", { value: "admin", children: t("admin") })] }) })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Btn, { onClick: () => setAdd(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_staff")] }), (q || fl.school_id || fl.role) && _jsxs(Btn, { variant: "ghost", onClick: () => { setFl({ school_id: "", role: "" }); setQ(""); }, children: [_jsx(X, { className: "h-4 w-4" }), t("reset_filters")] })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-2", children: list.map((s) => (_jsxs(Card, { className: "flex h-full min-w-0 flex-col overflow-hidden", children: [_jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [_jsxs("div", { className: "min-w-0 max-w-full", children: [_jsx("p", { className: "break-words font-semibold", children: s.name }), _jsxs("p", { className: "break-all text-xs text-slate-500", children: ["@", s.username, s.school_name ? ` · ${s.school_name}` : ""] })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [_jsx(Chip, { tone: "blue", children: t(s.role) }), _jsx(Chip, { tone: "slate", children: gLabel(t, s.gender) }), _jsx(Chip, { tone: s.is_active ? "green" : "slate", children: s.is_active ? t("active") : t("inactive") }), _jsx(Kebab, { items: [
                                                { label: t("edit_staff"), onClick: () => setEdit(s) },
                                                { label: t("edit_access"), onClick: () => setAccess(s), hidden: s.role !== "teacher" },
                                                { label: t("reset_pw"), onClick: () => { const p = window.prompt(t("new_pw")); if (p)
                                                        run(() => api("reset_staff_password", { id: s.id, new_password: p })); } },
                                                { label: s.is_active ? t("inactive") : t("active"), onClick: () => run(() => api("set_staff_active", { id: s.id, is_active: !s.is_active })) },
                                                { label: t("delete"), del: { kind: "teacher", id: s.id, label: s.name, onDone: () => { reload(); reloadScope(); } }, hidden: s.role !== "teacher" },
                                            ] })] })] }), s.role === "teacher" && _jsx("div", { className: "mt-2 flex flex-wrap gap-1.5", children: s.classes.length ? s.classes.map((c) => _jsxs(Chip, { tone: "slate", children: [c.class_name, " ", c.section] }, c.id)) : _jsx("span", { className: "text-xs text-slate-500", children: t("no_classes_yet") }) })] }, s.id))) })), add && _jsx(StaffAddModal, { schools: schools, onClose: () => setAdd(false), onDone: () => { setAdd(false); reload(); } }), access && _jsx(TeacherAccessModal, { st: access, schools: schools, onClose: () => setAccess(null), onDone: () => { setAccess(null); reload(); } }), edit && _jsx(StaffEditModal, { st: edit, onClose: () => setEdit(null), onDone: () => { setEdit(null); reload(); } })] }));
}
function StaffEditModal({ st, onClose, onDone }) {
    const { t } = useT();
    const [name, setName] = useState(st.name), [g, setG] = useState(st.gender ?? ""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
            await api("update_staff", { id: st.id, name, gender: g });
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: `${t("edit_staff")}: @${st.username}`, onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("staff_name"), children: _jsx("input", { className: inp, value: name, onChange: (e) => setName(e.target.value), required: true, minLength: 2 }) }), _jsx(GenderSelect, { value: g, onChange: setG }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
function StaffAddModal({ schools, onClose, onDone }) {
    const { t } = useT();
    const [f, setF] = useState({ name: "", username: "", role: "teacher", gender: "", password: "", school_id: schools.length === 1 ? schools[0].id : "" });
    const [picked, setPicked] = useState([]);
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const create = async (e) => {
        e.preventDefault();
        setErr("");
        if (f.role !== "admin" && !f.school_id)
            return setErr(t("select_school"));
        setBusy(true);
        try {
            await api("add_staff", { ...f, school_id: f.role !== "admin" ? f.school_id : undefined, class_ids: f.role === "teacher" ? picked : [] });
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: t("add_staff"), onClose: onClose, children: _jsxs("form", { onSubmit: create, className: "space-y-4", children: [_jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: f.role, onChange: (e) => { setF({ ...f, role: e.target.value }); setPicked([]); }, children: [_jsx("option", { value: "teacher", children: t("teacher") }), _jsx("option", { value: "school_admin", children: t("school_admin") }), _jsx("option", { value: "admin", children: t("admin") })] }) }), _jsx(Field, { label: t("staff_name"), children: _jsx("input", { className: inp, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }), required: true }) }), _jsx(Field, { label: t("username"), children: _jsx("input", { className: inp, value: f.username, autoCapitalize: "none", onChange: (e) => setF({ ...f, username: e.target.value }), required: true }) }), _jsx(GenderSelect, { value: f.gender, onChange: (v) => setF({ ...f, gender: v }) }), _jsx(Field, { label: t("password"), hint: "Min 8", children: _jsx("input", { type: "password", className: inp, value: f.password, onChange: (e) => setF({ ...f, password: e.target.value }), required: true, minLength: 8 }) }), f.role !== "admin" && (_jsxs(_Fragment, { children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: f.school_id, onChange: (e) => { setF({ ...f, school_id: e.target.value }); setPicked([]); }, required: true, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), f.role === "teacher" && _jsx(Field, { label: t("assign_classes"), children: _jsx(ClassChecks, { schoolId: f.school_id, picked: picked, setPicked: setPicked }) })] })), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
function AdminTickets() {
    const { t } = useT();
    const { schools } = useScope();
    const [fl, setFl] = useState({ school_id: "", user_role: "", status: "" }), [open, setOpen] = useState(null);
    const { data, loading, err, reload } = useLoad(() => api("tickets_list", { school_id: fl.school_id || undefined, user_role: fl.user_role || undefined, status: fl.status || undefined }), [fl.school_id, fl.user_role, fl.status]);
    if (open)
        return _jsx(TicketThread, { id: open, role: "staff", isAdmin: true, onBack: () => { setOpen(null); reload(); }, onChanged: reload });
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-3", children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => setFl({ ...fl, school_id: e.target.value }), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: fl.user_role, onChange: (e) => setFl({ ...fl, user_role: e.target.value }), children: [_jsx("option", { value: "", children: t("all_roles") }), _jsx("option", { value: "student", children: t("student") }), _jsx("option", { value: "teacher", children: t("teacher") })] }) }), _jsx(Field, { label: t("st_label"), children: _jsxs("select", { className: inp, value: fl.status, onChange: (e) => setFl({ ...fl, status: e.target.value }), children: [_jsx("option", { value: "", children: t("all_status") }), ["open", "in_progress", "resolved", "closed"].map((x) => _jsx("option", { value: x, children: t("s_" + x) }, x))] }) })] }), loading && !data ? _jsx(Spinner, {}) : !(data?.tickets ?? []).length ? _jsx(Empty, { text: t("no_tickets") }) : data.tickets.map((k) => (_jsx("button", { onClick: () => setOpen(k.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-indigo-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", k.ticket_no] }), _jsx(Chip, { tone: TK_TONE[k.status], children: t("s_" + k.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + k.category) }), _jsx(Chip, { tone: "blue", children: t(k.user_role) })] }), _jsx("p", { className: "font-semibold text-[#1a213e]", children: k.subject }), _jsxs("p", { className: "text-xs text-slate-500", children: [k.user_name, k.school_name ? ` · ${k.school_name}` : "", " \u00B7 ", fmtTs(k.updated_at)] })] }) }, k.id)))] }));
}
function TeacherAccessModal({ st, schools, onClose, onDone }) {
    const { t } = useT();
    const [schoolId, setSchoolId] = useState(st.school_id ?? "");
    const [picked, setPicked] = useState(st.class_ids ?? []);
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (!schoolId)
            return setErr(t("select_school"));
        setBusy(true);
        try {
            await api("set_teacher_access", { id: st.id, school_id: schoolId, class_ids: picked });
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: `${t("edit_access")}: ${st.name}`, onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: schoolId, onChange: (e) => { setSchoolId(e.target.value); setPicked([]); }, required: true, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("assign_classes"), children: _jsx(ClassChecks, { schoolId: schoolId, picked: picked, setPicked: setPicked }) }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
function SchoolsPage() {
    const { t } = useT();
    const { me, classes, reload: reloadScope } = useScope();
    const isAdmin = me?.role === "admin";
    const ov = useLoad(() => (isAdmin ? api("schools_overview") : Promise.resolve(null)), []);
    const [modal, setModal] = useState(null);
    const done = () => { setModal(null); ov.reload(); reloadScope(); };
    const act = async (fn) => { try {
        await fn();
        notify(t("saved"));
        ov.reload();
        reloadScope();
    }
    catch (x) {
        notify(x.message, "err");
    } };
    if (!isAdmin) {
        return (_jsxs(_Fragment, { children: [_jsxs(Btn, { onClick: () => setModal({ type: "class" }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_class")] }), !classes.length ? _jsx(Empty, { text: t("no_classes_yet") }) : (_jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: classes.map((c) => (_jsxs(Card, { children: [_jsx("p", { className: "text-xs text-slate-500", children: c.school_name }), _jsxs("p", { className: "text-lg font-semibold text-[#1a213e]", children: [c.class_name, " ", c.section] })] }, c.id))) })), modal?.type === "class" && _jsx(ClassModal, { onClose: () => setModal(null), onDone: done })] }));
    }
    if (ov.loading && !ov.data)
        return _jsx(Spinner, {});
    if (ov.err)
        return _jsx(ErrorBox, { msg: ov.err, retry: ov.reload });
    const schools = ov.data?.schools ?? [];
    return (_jsxs(_Fragment, { children: [_jsxs(Btn, { onClick: () => setModal({ type: "school" }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_school")] }), !schools.length ? _jsx(Empty, { text: t("nothing") }) : schools.map((sc) => (_jsxs(Card, { children: [_jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [_jsxs("div", { children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsx("h3", { className: "text-base font-semibold text-[#1a213e]", children: sc.name }), _jsx(Chip, { tone: sc.is_active ? "green" : "slate", children: sc.is_active ? t("active") : t("inactive") })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [sc.classes.length, " ", t("classes"), " \u00B7 ", sc.student_count, " ", t("students_n"), " \u00B7 ", sc.teacher_count, " ", t("teachers_n")] })] }), _jsx(Kebab, { items: [
                                    { label: t("add_class"), Icon: Plus, onClick: () => setModal({ type: "class", school_id: sc.id, school_name: sc.name }) },
                                    { label: t("rename"), onClick: () => { const n = window.prompt(t("school_name"), sc.name); if (n && n.trim() !== sc.name)
                                            act(() => api("update_school", { id: sc.id, name: n.trim() })); } },
                                    { label: sc.is_active ? t("inactive") : t("active"), onClick: () => window.confirm(sc.is_active ? "Deactivate this school? Its teachers and students will not be able to log in." : "Activate this school?") && act(() => api("update_school", { id: sc.id, is_active: !sc.is_active })) },
                                    { label: t("delete"), del: { kind: "school", id: sc.id, label: sc.name, onDone: () => { ov.reload(); reloadScope(); } } },
                                ] })] }), _jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: sc.classes.length ? sc.classes.map((c) => _jsxs("span", { className: "inline-flex items-center gap-1", children: [_jsxs(Chip, { tone: "blue", children: [c.class_name, " ", c.section, " \u00B7 ", c.student_count] }), _jsx(Kebab, { label: `${c.class_name} ${c.section}`, items: [{ label: t("delete"), del: { kind: "class", id: c.id, label: `${sc.name} · ${c.class_name} ${c.section}`, onDone: () => { ov.reload(); reloadScope(); } } }] })] }, c.id)) : _jsx("span", { className: "text-xs text-slate-500", children: t("no_classes_yet") }) })] }, sc.id))), modal?.type === "school" && _jsx(SchoolModal, { onClose: () => setModal(null), onDone: done }), modal?.type === "class" && _jsx(ClassModal, { schoolId: modal.school_id, schoolName: modal.school_name, onClose: () => setModal(null), onDone: done })] }));
}
function SchoolModal({ onClose, onDone }) {
    const { t } = useT();
    const [name, setName] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            await api("add_school", { name });
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: t("add_school"), onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("school_name"), children: _jsx("input", { className: inp, value: name, maxLength: 80, onChange: (e) => setName(e.target.value), required: true, minLength: 2 }) }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
function ClassModal({ schoolId, schoolName, onClose, onDone }) {
    const { t } = useT();
    const [cn, setCn] = useState(""), [sec, setSec] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            await api("add_class", { school_id: schoolId, class_name: cn, section: sec });
            notify(t("saved"));
            onDone();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: `${t("add_class")}${schoolName ? ` · ${schoolName}` : ""}`, onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("class_name"), children: _jsx("input", { className: inp, value: cn, maxLength: 20, onChange: (e) => setCn(e.target.value), required: true }) }), _jsx(Field, { label: t("section_name"), children: _jsx("input", { className: inp, value: sec, maxLength: 10, onChange: (e) => setSec(e.target.value), required: true }) }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
}
/* ================================== ROOT ================================== */
/* ====================== v5: delete, monitor, backup, notices ====================== */
function exportCsv(name, head, rows) {
    downloadText(name, [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n"));
}
function ConfirmDelete({ kind, ids, label, onClose, onDone }) {
    const { t } = useT();
    const [pw, setPw] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
            await api("admin_delete", { kind, ids, password: pw });
            notify(t("deleted"));
            onDone();
            onClose();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: t("delete_title"), onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsxs("div", { className: "rounded-xl bg-red-50 p-3 text-sm text-red-800", children: [_jsx("p", { className: "font-semibold", children: label }), _jsx("p", { className: "mt-1", children: t("del_warn_" + kind) }), _jsx("p", { className: "mt-1 font-semibold", children: t("del_forever") })] }), _jsx(Field, { label: t("admin_pw"), children: _jsx("input", { type: "password", autoComplete: "current-password", className: inp, value: pw, onChange: (e) => setPw(e.target.value), required: true }) }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex gap-3", children: [_jsxs(Btn, { type: "submit", variant: "danger", busy: busy, className: "flex-1", children: [_jsx(Trash2, { className: "h-4 w-4" }), t("delete_forever")] }), _jsx(Btn, { type: "button", variant: "ghost", onClick: onClose, children: t("cancel") })] })] }) }));
}
function Dots() { return _jsxs("svg", { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "currentColor", "aria-hidden": "true", children: [_jsx("circle", { cx: "12", cy: "5", r: "2" }), _jsx("circle", { cx: "12", cy: "12", r: "2" }), _jsx("circle", { cx: "12", cy: "19", r: "2" })] }); }
function Kebab({ items, label }) {
    const { t } = useT();
    const { me } = useScope();
    const [pos, setPos] = useState(null);
    const [dd, setDd] = useState(null);
    const menuRef = useRef(null), btnRef = useRef(null), anchorTop = useRef(0);
    const vis = items.filter((i) => !i.hidden && (!i.del || me?.role === "admin"));
    useEffect(() => {
        if (!pos)
            return;
        const close = (e) => { if (e && menuRef.current && menuRef.current.contains(e.target))
            return; const r = btnRef.current?.getBoundingClientRect(); if (r && Math.abs(r.top - anchorTop.current) < 2)
            return; setPos(null); };
        const key = (e) => { if (e.key === "Escape")
            setPos(null); };
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        window.addEventListener("keydown", key);
        return () => { window.removeEventListener("scroll", close, true); window.removeEventListener("resize", close); window.removeEventListener("keydown", key); };
    }, [pos]);
    if (!vis.length)
        return null;
    const openMenu = (e) => {
        e.stopPropagation();
        const r = e.currentTarget.getBoundingClientRect();
        anchorTop.current = r.top;
        const h = vis.length * 44 + 16;
        const x = Math.max(8, Math.min(r.right - 224, window.innerWidth - 232));
        let y = r.bottom + 4;
        if (y + h > window.innerHeight - 8)
            y = Math.max(8, r.top - h - 4);
        setPos({ x, y });
    };
    return (_jsxs(_Fragment, { children: [_jsx("button", { ref: btnRef, type: "button", "data-testid": "kebab", "data-tut": "kebab", "aria-label": label ?? t("more_actions"), "aria-haspopup": "menu", onClick: openMenu, className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-300", children: _jsx(Dots, {}) }), pos && (_jsx("div", { "data-kebab-overlay": true, className: "fixed inset-0 z-[70]", onClick: (e) => { e.stopPropagation(); setPos(null); }, children: _jsx("div", { ref: menuRef, role: "menu", style: { left: pos.x, top: pos.y }, onClick: (e) => e.stopPropagation(), className: "fixed max-h-[70vh] w-56 overflow-y-auto rounded-2xl bg-white py-2 shadow-xl ring-1 ring-slate-200", children: vis.map((i, k) => {
                        const I = i.del ? Trash2 : i.Icon;
                        return (_jsxs("button", { type: "button", role: "menuitem", "aria-label": i.del ? `${t("delete")} ${i.del.label}` : undefined, onClick: () => { setPos(null); if (i.del)
                                setDd(i.del);
                            else
                                i.onClick?.(); }, className: `flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-slate-50 ${i.danger || i.del ? "text-red-700" : "text-slate-800"}`, children: [I ? _jsx(I, { className: "h-4 w-4 shrink-0" }) : _jsx("span", { className: "h-4 w-4 shrink-0" }), i.label] }, k));
                    }) }) })), dd && _jsx(ConfirmDelete, { kind: dd.kind, ids: [dd.id], label: dd.label, onClose: () => setDd(null), onDone: dd.onDone })] }));
}
function DelBtn({ kind, id, label, onDone, compact }) {
    const { t } = useT();
    const { me } = useScope();
    const [open, setOpen] = useState(false);
    if (me?.role !== "admin")
        return null;
    return (_jsxs(_Fragment, { children: [_jsxs(Btn, { type: "button", variant: "ghost", className: compact ? "!px-2 !py-1 !text-red-700" : "!px-3 !py-2 !text-red-700", "aria-label": `${t("delete")} ${label}`, onClick: (e) => { e.stopPropagation(); setOpen(true); }, children: [_jsx(Trash2, { className: "h-4 w-4" }), !compact && t("delete")] }), open && _jsx(ConfirmDelete, { kind: kind, ids: [id], label: label, onClose: () => setOpen(false), onDone: onDone })] }));
}
function MonitorPage() {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("activity_monitor"), []);
    useEffect(() => { const i = setInterval(reload, 30000); return () => clearInterval(i); }, [reload]);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err && !data)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const d = data;
    const box = (label, a, b) => (_jsxs(Card, { children: [_jsx("p", { className: "text-xs text-slate-500", children: label }), _jsxs("p", { className: "text-2xl font-bold text-[#1a213e]", children: [a, b !== undefined && _jsxs("span", { className: "text-sm font-normal text-slate-400", children: [" ", t("of_total"), " ", b] })] })] }));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsx(Btn, { variant: "ghost", busy: loading, onClick: reload, children: t("refresh") }), _jsx("span", { className: "text-xs text-slate-500", children: t("auto_refresh") })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", "data-testid": "monitor-stats", children: [box(`${t("online_now")} · ${t("students_n2")}`, d.online_now.students, d.totals.students), box(`${t("online_now")} · ${t("teachers_n2")}`, d.online_now.teachers, d.totals.teachers), box(`${t("active_24h")} · ${t("students_n2")}`, d.active_24h.students, d.totals.students), box(`${t("active_24h")} · ${t("teachers_n2")}`, d.active_24h.teachers, d.totals.teachers), box(t("logins_day"), d.logins.day), box(t("logins_week"), d.logins.week)] }), _jsxs(Card, { children: [_jsx("h3", { className: "mb-2 font-semibold text-[#1a213e]", children: t("who_online") }), !d.online.length ? _jsx("p", { className: "text-sm text-slate-500", children: t("nobody") }) : (_jsx("ul", { className: "divide-y divide-slate-100 text-sm", children: d.online.map((o, i) => (_jsxs("li", { className: "flex flex-wrap items-center justify-between gap-2 py-2", children: [_jsxs("span", { children: [_jsx("span", { className: "font-medium", children: o.name }), " ", _jsx(Chip, { tone: o.role === "student" ? "blue" : "green", children: t(o.role) }), " ", _jsx("span", { className: "text-xs text-slate-500", children: o.where })] }), _jsx("span", { className: "text-xs text-slate-500", children: fmtTs(o.last_seen_at) })] }, i))) }))] }), _jsxs(Card, { children: [_jsx("h3", { className: "mb-2 font-semibold text-[#1a213e]", children: t("recent_logins") }), !d.recent.length ? _jsx("p", { className: "text-sm text-slate-500", children: t("nothing") }) : (_jsx("div", { className: "overflow-x-auto", children: _jsx("table", { className: "w-full min-w-[520px] text-left text-sm", children: _jsx("tbody", { children: d.recent.map((r) => (_jsxs("tr", { className: "border-t border-slate-100", children: [_jsx("td", { className: "py-2 pr-3 font-medium", children: r.user_name }), _jsx("td", { className: "pr-3", children: _jsx(Chip, { tone: r.user_role === "student" ? "blue" : "green", children: t(r.user_role) }) }), _jsx("td", { className: "pr-3 text-xs text-slate-500", children: [r.school_name, r.class_label].filter(Boolean).join(" · ") }), _jsx("td", { className: "text-xs text-slate-500", children: fmtTs(r.created_at) })] }, r.id))) }) }) }))] })] }));
}
function BackupPage() {
    const { t } = useT();
    const [busy, setBusy] = useState(false);
    const [f, setF] = useState({ password: "", setup_key: "", confirm: "" }), [rb, setRb] = useState(false), [err, setErr] = useState("");
    const backup = async () => {
        setBusy(true);
        try {
            const j = await api("export_data");
            const enc = new TextEncoder(), files = [];
            for (const [name, rows] of Object.entries(j.tables)) {
                const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
                const txt = "﻿" + [cols, ...rows.map((r) => cols.map((c) => (r[c] !== null && typeof r[c] === "object" ? JSON.stringify(r[c]) : r[c])))].map((r) => r.map(csvCell).join(",")).join("\n");
                files.push({ name: `${name}.csv`, data: enc.encode(txt) });
            }
            const url = URL.createObjectURL(makeZip(files)), a = document.createElement("a");
            a.href = url;
            a.download = `backup_${new Date().toISOString().slice(0, 10)}.zip`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
            notify(t("backup_done"));
        }
        catch (x) {
            notify(x.message, "err");
        }
        finally {
            setBusy(false);
        }
    };
    const [fb, setFb] = useState("");
    const backupFiles = async () => {
        setBusy(true);
        try {
            const enc = new TextEncoder();
            void enc;
            let total = 0;
            for (const bucket of ["student-photos", "leave-attachments", "activity-reference-files", "activity-submissions", "support-files"]) {
                const { paths } = await api("export_files_list", { bucket });
                if (!paths.length)
                    continue;
                const files = [];
                for (let i = 0; i < paths.length; i += 50) {
                    setFb(`${bucket}: ${i}/${paths.length}`);
                    const { files: urls } = await api("export_files_urls", { bucket, paths: paths.slice(i, i + 50) });
                    for (const u of urls) {
                        const r = await fetch(u.url);
                        if (!r.ok)
                            throw new Error(`Could not download ${u.path}`);
                        files.push({ name: u.path, data: new Uint8Array(await r.arrayBuffer()) });
                    }
                }
                total += files.length;
                const url = URL.createObjectURL(makeZip(files)), a = document.createElement("a");
                a.href = url;
                a.download = `files_${bucket}_${new Date().toISOString().slice(0, 10)}.zip`;
                a.click();
                await new Promise((r) => setTimeout(r, 800));
                URL.revokeObjectURL(url);
            }
            setFb("");
            notify(`${t("files_done")} (${total})`);
        }
        catch (x) {
            setFb("");
            notify(x.message, "err");
        }
        finally {
            setBusy(false);
        }
    };
    const reset = async (e) => {
        e.preventDefault();
        setErr("");
        if (f.confirm !== "RESET")
            return setErr(t("type_reset"));
        setRb(true);
        try {
            await api("factory_reset", f);
            localStorage.removeItem(TOKEN_KEY.staff);
            sessionStorage.removeItem(TOKEN_KEY.staff);
            localStorage.removeItem(TOKEN_KEY.student);
            notify(t("reset_ok"));
            setTimeout(() => { location.hash = "#/admin"; location.reload(); }, 800);
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setRb(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsxs("h3", { className: "flex items-center gap-2 font-semibold text-[#1a213e]", children: [_jsx(Database, { className: "h-5 w-5" }), t("backup_h")] }), _jsx("p", { className: "mt-1 text-sm text-slate-600", children: t("backup_p") }), _jsx("p", { className: "mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900", children: t("backup_warn") }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-2", children: [_jsxs(Btn, { busy: busy, onClick: backup, children: [_jsx(Download, { className: "h-4 w-4" }), t("backup_btn")] }), _jsxs(Btn, { variant: "ghost", busy: busy, onClick: backupFiles, children: [_jsx(Download, { className: "h-4 w-4" }), t("backup_files_btn")] })] }), fb && _jsx("p", { className: "mt-2 text-xs text-slate-500", children: fb }), _jsx("p", { className: "mt-2 text-xs text-slate-500", children: t("no_restore") })] }), _jsxs(Card, { className: "!ring-red-300", children: [_jsxs("h3", { className: "flex items-center gap-2 font-semibold text-red-700", children: [_jsx(Trash2, { className: "h-5 w-5" }), t("reset_h")] }), _jsx("p", { className: "mt-1 text-sm text-red-800", children: t("reset_p") }), _jsxs("form", { onSubmit: reset, className: "mt-3 space-y-3", children: [_jsx(Field, { label: t("admin_pw"), children: _jsx("input", { type: "password", autoComplete: "current-password", className: inp, value: f.password, onChange: (e) => setF({ ...f, password: e.target.value }), required: true }) }), _jsx(Field, { label: t("setup_key"), children: _jsx("input", { type: "password", autoComplete: "off", className: inp, value: f.setup_key, onChange: (e) => setF({ ...f, setup_key: e.target.value }), required: true }) }), _jsx(Field, { label: t("type_reset"), children: _jsx("input", { className: inp, autoCapitalize: "characters", autoComplete: "off", value: f.confirm, onChange: (e) => setF({ ...f, confirm: e.target.value }), placeholder: "RESET", required: true }) }), _jsx(Err, { msg: err }), _jsxs(Btn, { type: "submit", variant: "danger", busy: rb, disabled: f.confirm !== "RESET", children: [_jsx(Trash2, { className: "h-4 w-4" }), t("reset_btn")] })] })] })] }));
}
function NoticesStudent() {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("notices_list", {}, "student"), []);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = data?.notices ?? [];
    if (!list.length)
        return _jsx(Empty, { text: t("no_notices") });
    return _jsx(_Fragment, { children: list.map((n) => (_jsxs(Card, { children: [_jsx("h3", { className: "font-semibold text-[#1a213e]", children: n.title }), _jsxs("p", { className: "text-xs text-slate-500", children: [n.author_name, " \u00B7 ", fmtTs(n.created_at)] }), _jsx(Txt, { className: "mt-2 text-sm", text: n.body })] }, n.id))) });
}
function NoticesPage() {
    const { t } = useT();
    const { classes, schools, me } = useScope();
    const [scope, setScope] = useState({ school_id: "", class_id: "" }), [form, setForm] = useState(false);
    const { data, loading, err, reload } = useLoad(() => api("notices_list", { school_id: scope.school_id || undefined, class_id: scope.class_id || undefined }), [scope.school_id, scope.class_id]);
    const remove = async (id) => { if (!window.confirm(t("del_warn_notice")))
        return; try {
        await api("notice_delete", { id });
        notify(t("deleted"));
        reload();
    }
    catch (x) {
        notify(x.message, "err");
    } };
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = data?.notices ?? [];
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 [&>*]:self-end", children: [_jsxs(Btn, { "data-tut": "new-notice", className: "mb-px", onClick: () => setForm(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_notice")] }), _jsx(ScopePicker, { value: scope, onChange: setScope })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("no_notices") }) : list.map((n) => (_jsxs(Card, { children: [_jsxs("div", { className: "mb-1 flex items-start justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: "slate", children: n.class_label }), _jsxs("span", { className: "text-xs text-slate-500", children: [n.author_name, " \u00B7 ", fmtTs(n.created_at)] })] }), n.can_delete && _jsx(Kebab, { items: [
                                    { label: t("delete"), del: { kind: "notice", id: n.id, label: n.title, onDone: reload }, hidden: false },
                                    { label: t("delete"), danger: true, Icon: Trash2, onClick: () => remove(n.id), hidden: me?.role === "admin" },
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#1a213e]", children: n.title }), _jsx(Txt, { className: "mt-1 text-sm", text: n.body })] }, n.id))), form && _jsx(NoticeForm, { classes: classes, schools: schools, onClose: () => setForm(false), onSaved: () => { setForm(false); reload(); } })] }));
}
function NoticeDelTeacher({ id, onDelete }) {
    const { t } = useT();
    const { me } = useScope();
    if (me?.role === "admin")
        return null;
    return _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2 !text-red-700", onClick: () => onDelete(id), children: [_jsx(Trash2, { className: "h-4 w-4" }), t("delete")] });
}
function NoticeForm({ classes, schools, onClose, onSaved }) {
    const { t } = useT();
    const [schoolId, setSchoolId] = useState(schools.length === 1 ? schools[0].id : classes[0]?.school_id ?? "");
    const [picked, setPicked] = useState([]), [title, setTitle] = useState(""), [body, setBody] = useState("");
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (!picked.length)
            return setErr(t("pick_one_class"));
        setBusy(true);
        try {
            await api("notice_create", { title, body, class_ids: picked });
            notify(t("notice_sent"));
            onSaved();
        }
        catch (x) {
            setErr(x.message);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsx(Modal, { title: t("new_notice"), onClose: onClose, children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [schools.length > 1 && (_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: schoolId, onChange: (e) => { setSchoolId(e.target.value); setPicked([]); }, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) })), _jsx(Field, { label: t("notice_for"), children: _jsx(ClassChecks, { schoolId: schoolId, picked: picked, setPicked: setPicked }) }), _jsx(Field, { label: t("notice_title"), children: _jsx("input", { className: inp, value: title, minLength: 3, maxLength: 150, required: true, onChange: (e) => setTitle(e.target.value) }) }), _jsxs(Field, { label: t("notice_body"), children: [_jsx("textarea", { className: inp, rows: 5, minLength: 3, maxLength: 4000, required: true, value: body, onChange: (e) => setBody(e.target.value) }), _jsx(LinkHint, {})] }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] }) }));
}
function Home() {
    const { t } = useT();
    const items = [["#/student", t("student"), User], ["#/teacher", t("teacher"), Users], ["#/admin", t("admin"), ShieldCheck]];
    return (_jsx(AuthShell, { title: t("app"), children: _jsx("div", { className: "space-y-3", children: items.map(([href, label, Icon]) => (_jsxs("a", { href: href, className: "flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-[#1a213e] ring-1 ring-slate-200 hover:bg-indigo-50", children: [_jsx(Icon, { className: "h-5 w-5" }), label] }, href))) }) }));
}
export default function App() {
    const [lang, setLangState] = useState(() => localStorage.getItem("sp_lang") || "hi");
    const setLang = (l) => { localStorage.setItem("sp_lang", l); setLangState(l); };
    const t = useCallback((k) => DICT[lang][k] ?? DICT.en[k] ?? k, [lang]);
    useEffect(() => { applyBrand(); }, []);
    useEffect(() => {
        const h = () => location.reload();
        window.addEventListener("hashchange", h);
        return () => window.removeEventListener("hashchange", h);
    }, []);
    const p = (location.hash.replace(/^#/, "") || "/").replace(/\/+$/, "");
    const unconfigured = !CFG.API_URL || CFG.API_URL.includes("YOUR_PROJECT_REF");
    return (_jsxs(LangCtx.Provider, { value: { lang, setLang, t }, children: [_jsx(Toaster, {}), unconfigured ? _jsx(AuthShell, { title: "Setup needed", sub: "index.html", children: _jsx("p", { className: "text-sm text-slate-600", children: "Open index.html and fill API_URL and ANON_KEY in the APP_CONFIG block, then save." }) }) : p === "/student" ? _jsx(StudentApp, {}) : p === "/teacher" ? _jsx(StaffApp, { portal: "teacher" }) : p === "/admin" ? _jsx(StaffApp, { portal: "admin" }) : _jsx(Home, {})] }));
}
