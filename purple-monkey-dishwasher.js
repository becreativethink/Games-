import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/App.tsx : Student Portal (/student), Teacher Portal (/teacher), Admin Portal (/admin)
import { createContext, useCallback, useContext, useEffect, useRef, useState, } from "react";
import { Building2, Camera, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, Download, FileText, GraduationCap, Image as ImageIcon, Activity, Bell, Database, KeyRound, LifeBuoy, LayoutDashboard, Loader2, LogOut, Menu, MessageSquare, Plus, Search, ShieldCheck, Trash2, Upload, User, UserCog, Users, X, } from "lucide-react";
const ROWS = [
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
];
const DICT = { en: {}, pa: {}, hi: {} };
for (const [k, en, pa, hi] of ROWS) {
    DICT.en[k] = en;
    if (pa)
        DICT.pa[k] = pa;
    DICT.hi[k] = hi;
}
const LangCtx = createContext({
    lang: "hi", setLang: () => { }, t: (k) => k,
});
const useT = () => useContext(LangCtx);
/* ============================ API + helpers ============================ */
const CFG = (window.APP_CONFIG ?? {});
const API = CFG.API_URL;
const APIKEY = CFG.ANON_KEY || undefined;
const TOKEN_KEY = { student: "sp_student", staff: "sp_staff" };
const tokenStore = (r) => (r === "student" ? localStorage : sessionStorage);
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
const inp = "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
function Btn({ variant = "primary", busy, className = "", children, disabled, ...p }) {
    const v = { primary: "bg-[#0f2a5c] text-white hover:bg-[#0b2048]", ghost: "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50", danger: "bg-red-600 text-white hover:bg-red-700" }[variant];
    return (_jsxs("button", { ...p, disabled: disabled || busy, className: `inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition disabled:opacity-50 ${v} ${className}`, children: [busy && _jsx(Loader2, { className: "h-4 w-4 animate-spin" }), children] }));
}
function Field({ label, hint, children }) {
    return (_jsxs("label", { className: "block", children: [_jsx("span", { className: "mb-1 block text-sm font-medium text-slate-700", children: label }), children, hint && _jsx("span", { className: "mt-1 block text-xs text-slate-500", children: hint })] }));
}
const Card = ({ children, className = "" }) => (_jsx("div", { className: `rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`, children: children }));
const Spinner = () => (_jsx("div", { className: "flex justify-center py-12 text-blue-900", children: _jsx(Loader2, { className: "h-7 w-7 animate-spin" }) }));
const Empty = ({ text }) => (_jsx("div", { className: "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500", children: text }));
function ErrorBox({ msg, retry }) {
    const { t } = useT();
    return (_jsxs("div", { className: "rounded-2xl bg-red-50 p-4 text-sm text-red-700", children: [msg, retry && _jsx("button", { onClick: retry, className: "ml-3 font-semibold underline", children: t("retry") })] }));
}
function Chip({ tone, children }) {
    const c = { green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", slate: "bg-slate-100 text-slate-600", blue: "bg-blue-50 text-blue-800", red: "bg-red-50 text-red-700" }[tone];
    return _jsx("span", { className: `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${c}`, children: children });
}
function Avatar({ url, name, size = 40 }) {
    return url
        ? _jsx("img", { src: url, alt: "", style: { width: size, height: size }, className: "shrink-0 rounded-full bg-slate-100 object-cover" })
        : _jsx("div", { style: { width: size, height: size }, className: "flex shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-900", children: (name || "?").slice(0, 1).toUpperCase() });
}
function Modal({ title, onClose, children, wide }) {
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-4", onClick: onClose, children: _jsxs("div", { onClick: (e) => e.stopPropagation(), className: `max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl ${wide ? "sm:max-w-3xl" : "sm:max-w-lg"}`, children: [_jsxs("div", { className: "mb-4 flex items-start justify-between gap-3", children: [_jsx("h3", { className: "text-lg font-semibold text-[#0f2a5c]", children: title }), _jsx("button", { onClick: onClose, className: "rounded-full p-1 text-slate-500 hover:bg-slate-100", "aria-label": "close", children: _jsx(X, { className: "h-5 w-5" }) })] }), children] }) }));
}
const Progress = ({ pct }) => (_jsx("div", { className: "h-2 w-full overflow-hidden rounded-full bg-slate-200", children: _jsx("div", { className: "h-full bg-blue-700 transition-all", style: { width: `${pct}%` } }) }));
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
    return (_jsxs("select", { "aria-label": t("language"), value: lang, onChange: (e) => setLang(e.target.value), className: "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm", children: [_jsx("option", { value: "en", children: "English" }), _jsx("option", { value: "pa", children: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40" }), _jsx("option", { value: "hi", children: "Hinglish" })] }));
}
function AuthShell({ title, sub, children }) {
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-slate-50 p-4", children: _jsxs("div", { className: "w-full max-w-md", children: [_jsx("div", { className: "mb-3 flex justify-end", children: _jsx(LangSwitch, {}) }), _jsxs(Card, { className: "p-6", children: [_jsxs("div", { className: "mb-5 flex items-center gap-3", children: [_jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f2a5c] text-white", children: _jsx(GraduationCap, { className: "h-6 w-6" }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-lg font-bold text-[#0f2a5c]", children: title }), sub && _jsx("p", { className: "text-xs text-slate-500", children: sub })] })] }), children] })] }) }));
}
function FilePick({ label, hint, accept, onPick, file, error }) {
    return (_jsxs(Field, { label: label, hint: hint, children: [_jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3", children: [_jsxs("label", { className: "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-blue-900 ring-1 ring-slate-300", children: [_jsx(Upload, { className: "h-4 w-4" }), " ", file ? "✓" : "", " ", _jsx(FileChoose, {}), _jsx("input", { type: "file", accept: accept, className: "hidden", onChange: (e) => onPick(e.target.files?.[0] ?? null) })] }), _jsx("span", { className: "min-w-0 truncate text-sm text-slate-600", children: file?.name ?? "" })] }), error && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: error })] }));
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
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const tk = data.ticket;
    const closed = tk.status === "closed" && !isAdmin;
    return (_jsxs("div", { className: "space-y-3", children: [_jsxs(Btn, { variant: "ghost", onClick: onBack, children: [_jsx(ChevronLeft, { className: "h-4 w-4" }), t("close_btn")] }), _jsxs(Card, { children: [_jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", tk.ticket_no] }), _jsx(Chip, { tone: TK_TONE[tk.status], children: t("s_" + tk.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + tk.category) })] }), isAdmin && _jsx(Kebab, { items: [
                                    ...["open", "in_progress", "resolved", "closed"].filter((x) => x !== tk.status).map((x) => ({ label: tk.status === "closed" && x === "open" ? t("reopen") : t("s_" + x), onClick: () => setStatus(x) })),
                                    { label: t("delete"), del: { kind: "ticket", id, label: `#${tk.ticket_no} ${tk.subject}`, onDone: () => { onChanged(); onBack(); } } },
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#0f2a5c]", children: tk.subject }), isAdmin && _jsxs("p", { className: "text-xs text-slate-500", children: [tk.user_name, " \u00B7 ", t(tk.user_role), tk.school_name ? ` · ${tk.school_name}` : ""] }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("created"), ": ", fmtTs(tk.created_at)] })] }), _jsx("div", { className: "space-y-2", children: data.messages.map((m) => (_jsxs("div", { className: `max-w-[90%] rounded-2xl p-3 text-sm ${m.sender_role === "admin" ? "ml-auto bg-[#0f2a5c] text-white" : "bg-white ring-1 ring-slate-200"}`, children: [_jsxs("p", { className: `mb-1 text-xs ${m.sender_role === "admin" ? "text-blue-200" : "text-slate-500"}`, children: [m.sender_role === "admin" ? t("admin") : m.sender_name, " \u00B7 ", fmtTs(m.created_at)] }), _jsx(Txt, { text: m.body, dark: m.sender_role === "admin" }), _jsx(Attachments, { items: m.attachments })] }, m.id))) }), !closed && (_jsxs("form", { onSubmit: send, className: "space-y-2", children: [_jsx("textarea", { className: inp, rows: 3, maxLength: 4000, value: body, onChange: (e) => setBody(e.target.value), placeholder: t("reply"), required: true }), _jsx(Shots, { files: files, setFiles: setFiles }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] }))] }));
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
    return (_jsxs(_Fragment, { children: [_jsxs(Btn, { onClick: () => setForm(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_req")] }), !(data?.tickets ?? []).length ? _jsx(Empty, { text: t("no_tickets") }) : data.tickets.map((k) => (_jsx("button", { onClick: () => setOpen(k.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-blue-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", k.ticket_no] }), _jsx(Chip, { tone: TK_TONE[k.status], children: t("s_" + k.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + k.category) })] }), _jsx("p", { className: "font-semibold text-[#0f2a5c]", children: k.subject }), _jsx("p", { className: "text-xs text-slate-500", children: fmtTs(k.updated_at) })] }) }, k.id))), form && (_jsx(Modal, { title: t("new_req"), onClose: () => setForm(false), children: _jsxs("form", { onSubmit: create, className: "space-y-4", children: [_jsx(Field, { label: t("category"), children: _jsx("select", { className: inp, value: f.category, onChange: (e) => setF({ ...f, category: e.target.value }), children: TK_CATS.map((c) => _jsx("option", { value: c, children: t("c_" + c) }, c)) }) }), _jsx(Field, { label: t("subject"), children: _jsx("input", { className: inp, value: f.subject, maxLength: 150, minLength: 3, required: true, onChange: (e) => setF({ ...f, subject: e.target.value }) }) }), _jsxs(Field, { label: t("description"), children: [_jsx("textarea", { className: inp, rows: 5, maxLength: 4000, required: true, value: f.description, onChange: (e) => setF({ ...f, description: e.target.value }) }), _jsx(LinkHint, {})] }), _jsx(Shots, { files: shots, setFiles: setShots }), _jsx(Err, { msg: fe }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("submit") })] }) }))] }));
}
const FileChoose = () => { const { t } = useT(); return _jsx(_Fragment, { children: t("choose_file") }); };
const Err = ({ msg }) => (msg ? _jsx("div", { className: "rounded-xl bg-red-50 p-3 text-sm text-red-700", children: msg }) : null);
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
            return _jsxs("span", { children: [_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer nofollow", onClick: (e) => e.stopPropagation(), className: `break-all underline underline-offset-2 ${dark ? "text-sky-200" : "text-blue-700"}`, children: url }), tail] }, i);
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
    return (_jsxs(Field, { label: `${t("shots")} (${t("optional")})`, hint: t("shots_hint").replace("{n}", String(max)), children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3", children: [files.map((f, i) => _jsx(Thumb, { file: f, onRemove: () => setFiles(files.filter((_, j) => j !== i)) }, f.name + i)), files.length < max && (_jsxs("label", { className: "inline-flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg bg-white text-xs font-medium text-blue-900 ring-1 ring-slate-300", children: [_jsx(Camera, { className: "h-5 w-5" }), t("i_add"), _jsx("input", { type: "file", multiple: true, accept: IMG.join(","), className: "hidden", onChange: (ev) => { add(ev.target.files); ev.target.value = ""; } })] }))] }), e && _jsx("span", { className: "mt-1 block text-xs text-red-600", children: e })] }));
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
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#0f2a5c]", children: d.activity_title }), staff && _jsx("p", { className: "text-xs text-slate-500", children: d.student_name }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("created"), ": ", fmtTs(d.created_at)] })] }), _jsx("div", { className: "space-y-2", children: data.messages.map((m) => {
                    const mine = staff ? m.sender_role !== "student" : m.sender_role === "student";
                    return (_jsxs("div", { className: `max-w-[92%] rounded-2xl p-3 text-sm ${mine ? "ml-auto bg-[#0f2a5c] text-white" : "bg-white ring-1 ring-slate-200"}`, children: [_jsxs("p", { className: `mb-1 text-xs ${mine ? "text-blue-200" : "text-slate-500"}`, children: [m.sender_name, " \u00B7 ", fmtTs(m.created_at)] }), _jsx(Txt, { text: m.body, dark: mine }), _jsx(Attachments, { items: m.attachments })] }, m.id));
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
    return (_jsxs("div", { className: "space-y-3 border-t border-slate-200 pt-4", children: [_jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsxs("h4", { className: "flex items-center gap-2 font-semibold text-[#0f2a5c]", children: [_jsx(MessageSquare, { className: "h-4 w-4" }), t("my_doubts")] }), _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", onClick: () => setAsk(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("ask_doubt")] })] }), !list.length ? _jsx("p", { className: "text-xs text-slate-500", children: t("no_doubts") }) : list.map((d) => (_jsxs("button", { onClick: () => setOpen(d.id), className: "block w-full rounded-xl bg-slate-50 p-3 text-left ring-1 ring-slate-200", children: [_jsxs("div", { className: "mb-1 flex items-center gap-2", children: [_jsx(Chip, { tone: DB_TONE[d.status], children: t("d_" + d.status) }), _jsx("span", { className: "text-xs text-slate-500", children: fmtTs(d.updated_at) })] }), _jsx("p", { className: "line-clamp-2 text-sm text-slate-700", children: d.description })] }, d.id))), ask && (_jsx(Modal, { title: t("ask_doubt"), onClose: () => setAsk(false), children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx("p", { className: "text-xs text-slate-500", children: a.title }), _jsxs(Field, { label: t("your_question"), children: [_jsx("textarea", { className: inp, rows: 5, minLength: 5, maxLength: 4000, required: true, value: text, onChange: (e) => setText(e.target.value) }), _jsx(LinkHint, {})] }), _jsx(Shots, { files: files, setFiles: setFiles }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("send") })] }) })), open && _jsx(Modal, { title: t("my_doubts"), onClose: () => { setOpen(null); reload(); }, children: _jsx(DoubtThread, { id: open, role: "student", staff: false, onBack: () => { setOpen(null); reload(); }, onChanged: reload }) })] }));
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
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-5", children: [_jsx(ScopePicker, { value: scope, onChange: setScope }), _jsx(Field, { label: t("student"), children: _jsx("input", { className: inp, placeholder: t("search_nr"), value: fl.q, onChange: (e) => setFl({ ...fl, q: e.target.value }) }) }), _jsx(Field, { label: t("activities"), children: _jsxs("select", { className: inp, value: fl.activity, onChange: (e) => setFl({ ...fl, activity: e.target.value }), children: [_jsx("option", { value: "", children: t("all_acts") }), titles.map((x) => _jsx("option", { value: x, children: x }, x))] }) }), _jsx(Field, { label: t("st_label"), children: _jsxs("select", { className: inp, value: fl.status, onChange: (e) => setFl({ ...fl, status: e.target.value }), children: [_jsx("option", { value: "", children: t("all_status") }), ["open", "answered", "resolved"].map((x) => _jsx("option", { value: x, children: t("d_" + x) }, x))] }) })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("no_doubts") }) : list.map((d) => (_jsx("button", { onClick: () => setOpen(d.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-blue-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: DB_TONE[d.status], children: t("d_" + d.status) }), _jsx(Chip, { tone: "slate", children: d.class_label })] }), _jsxs("p", { className: "font-semibold text-[#0f2a5c]", children: [d.student_name, " ", _jsxs("span", { className: "font-normal text-slate-500", children: ["\u00B7 ", t("roll"), " ", d.roll_number] })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [d.activity_title, " \u00B7 ", fmtTs(d.updated_at)] }), _jsx("p", { className: "mt-1 line-clamp-2 text-sm text-slate-600", children: d.description })] }) }, d.id)))] }));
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
    return (_jsx(Modal, { title: `${t("photo")} · ${s.student_name}`, onClose: onClose, children: _jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "flex justify-center", children: pv ? _jsx("img", { src: pv, alt: "", className: "h-32 w-32 rounded-full object-cover ring-2 ring-blue-200" }) : _jsx(Avatar, { url: s.photo_url, name: s.student_name, size: 128 }) }), pv && _jsx("p", { className: "text-center text-xs text-slate-500", children: t("i_preview") }), _jsx(FilePick, { label: t("photo"), hint: t("img_rules"), accept: IMG.join(","), onPick: pick, file: file, error: er }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsx(Btn, { busy: busy, disabled: !file || !!er, onClick: save, className: "flex-1", children: t("save") }), s.photo_url && _jsx(Btn, { variant: "ghost", disabled: busy, onClick: remove, children: t("remove_photo") })] })] }) }));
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
    return (_jsx(Modal, { title: t("bulk"), onClose: onClose, wide: true, children: _jsxs("div", { className: "space-y-4 text-sm", children: [!prev && !res && (_jsxs(_Fragment, { children: [_jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: classId, onChange: (e) => setClassId(e.target.value), children: [_jsx("option", { value: "", children: t("select_class") }), classes.map((c) => _jsx("option", { value: c.id, children: classLabel(c, withSchool) }, c.id))] }) }), _jsxs("p", { className: "text-slate-600", children: [t("csv_help"), " ", _jsx("code", { children: CSV_KEYS.join(", ") })] }), _jsxs(Btn, { variant: "ghost", onClick: template, children: [_jsx(Download, { className: "h-4 w-4" }), t("i_template")] }), _jsx("input", { type: "file", accept: ".csv,text/csv", onChange: (e) => load(e.target.files?.[0] ?? null) }), rows.length > 0 && _jsxs("p", { children: [rows.length, " ", t("rows_ready")] }), _jsx(Err, { msg: err }), _jsxs(Btn, { busy: busy, disabled: !rows.length, onClick: preview, className: "w-full", children: [_jsx(Search, { className: "h-4 w-4" }), t("check_file")] }), (hist.data?.batches ?? []).length > 0 && (_jsxs("div", { className: "border-t border-slate-200 pt-3", children: [_jsx("p", { className: "mb-2 font-semibold text-[#0f2a5c]", children: t("recent_imports") }), hist.data.batches.slice(0, 5).map((b) => (_jsxs("div", { className: "flex items-center justify-between gap-2 py-1 text-xs text-slate-600", children: [_jsxs("span", { children: [fmtTs(b.created_at), " \u00B7 ", b.class_label, " \u00B7 +", b.added, " / ~", b.updated, " / \u2717", b.failed] }), b.rolled_back_at ? _jsx(Chip, { tone: "slate", children: t("i_undone") }) : _jsx(Btn, { variant: "ghost", className: "!px-2 !py-1 text-xs", onClick: () => undo(b.id), children: t("i_undo") })] }, b.id)))] }))] })), prev && !res && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap gap-2", children: [_jsxs(Chip, { tone: "green", children: [t("grp_new"), ": ", prev.counts.new] }), _jsxs(Chip, { tone: "blue", children: [t("grp_existing"), ": ", prev.counts.update + prev.counts.unchanged] }), _jsxs(Chip, { tone: "amber", children: [t("grp_review"), ": ", prev.counts.review] }), _jsxs(Chip, { tone: "red", children: [t("grp_error"), ": ", prev.counts.error] })] }), _jsx("p", { className: "rounded-xl bg-blue-50 p-3 text-xs text-blue-900", children: t("csv_rules").split("{h}").join(String(prev.high)).split("{r}").join(String(prev.review)) }), groups.map(([key, title, list]) => list.length > 0 && (_jsxs("div", { className: "space-y-2", children: [_jsxs("h4", { className: "font-semibold text-[#0f2a5c]", children: [title, " (", list.length, ")"] }), list.map((r) => (_jsxs("div", { className: `rounded-xl p-3 ring-1 ${key === "review" ? "bg-amber-50 ring-amber-200" : key === "error" ? "bg-red-50 ring-red-200" : "bg-white ring-slate-200"}`, children: [_jsxs("p", { className: "font-medium", children: ["#", r.row, " \u00B7 ", r.data?.student_name || "—", r.confidence > 0 && _jsxs("span", { className: "ml-2 text-xs text-slate-500", children: [t("confidence"), ": ", r.confidence, "%"] })] }), r.match && _jsxs("p", { className: "text-xs text-slate-600", children: [t("existing_is"), ": ", r.match.student_name, " \u00B7 ", t("roll"), " ", r.match.roll_number, " \u00B7 ", r.match.e_punjab_id] }), r.reason && _jsx("p", { className: "text-xs text-slate-600", children: r.reason }), r.changes?.length > 0 && _jsx("ul", { className: "mt-1 space-y-0.5 text-xs", children: r.changes.map((c) => _jsxs("li", { children: [_jsx("b", { children: lab(c.field) }), ": ", _jsx("span", { className: "text-slate-500 line-through", children: String(c.from ?? "—") }), " \u2192 ", _jsx("span", { className: "text-emerald-700", children: String(c.to) })] }, c.field)) }), key === "review" && (_jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: [["update", t("act_update")], ["create", t("act_create")], ["skip", t("act_skip")]].map(([v, l]) => (_jsxs("label", { className: `cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ring-1 ${dec[r.row] === v ? "bg-[#0f2a5c] text-white ring-[#0f2a5c]" : "bg-white text-slate-700 ring-slate-300"}`, children: [_jsx("input", { type: "radio", className: "hidden", name: `d${r.row}`, checked: dec[r.row] === v, onChange: () => setDec({ ...dec, [r.row]: v }) }), l] }, v))) }))] }, r.row)))] }, key))), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Btn, { busy: busy, onClick: run, className: "flex-1", children: t("confirm_import") }), _jsx(Btn, { variant: "ghost", onClick: () => setPrev(null), children: t("i_back") })] }), _jsx("p", { className: "text-xs text-slate-500", children: t("default_pw_note") })] })), res && (_jsxs("div", { className: "space-y-3", children: [_jsx("h4", { className: "font-semibold text-emerald-700", children: t("import_done") }), _jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-5", children: [["total", t("i_total")], ["added", t("i_added")], ["updated", t("i_updated")], ["skipped", t("i_skipped")], ["failed", t("i_failed")]].map(([k, l]) => (_jsxs("div", { className: "rounded-xl bg-slate-50 p-3 text-center ring-1 ring-slate-200", children: [_jsx("p", { className: "text-xl font-bold text-[#0f2a5c]", children: res.summary[k] }), _jsx("p", { className: "text-xs text-slate-500", children: l })] }, k))) }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("dups_prevented"), ": ", res.summary.duplicates_prevented] }), res.results.filter((r) => r.action === "failed").map((r) => _jsxs("p", { className: "text-red-700", children: ["#", r.row, " ", r.name, ": ", r.error] }, r.row)), _jsxs("div", { className: "flex flex-wrap gap-3", children: [res.summary.failed > 0 && _jsxs(Btn, { variant: "ghost", onClick: errorReport, children: [_jsx(Download, { className: "h-4 w-4" }), t("error_report")] }), _jsx(Btn, { variant: "ghost", onClick: () => undo(res.batch_id), children: t("i_undo") }), _jsx(Btn, { onClick: onClose, children: t("close_btn") })] })] }))] }) }));
}
/* ============================ Shared: password ============================ */
function ChangePassword({ role, forced, onDone }) {
    const { t } = useT();
    const [o, setO] = useState(""), [n, setN] = useState(""), [c, setC] = useState("");
    const [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (n !== c)
            return setErr(t("pw_mismatch"));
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
    const form = (_jsxs("form", { onSubmit: go, className: "space-y-4", children: [forced && _jsx("p", { className: "rounded-xl bg-amber-50 p-3 text-sm text-amber-800", children: t("must_change") }), !forced && _jsx(Field, { label: t("old_pw"), children: _jsx("input", { type: "password", className: inp, value: o, onChange: (e) => setO(e.target.value), autoComplete: "current-password", required: true }) }), _jsx(Field, { label: t("new_pw"), children: _jsx("input", { type: "password", className: inp, value: n, onChange: (e) => setN(e.target.value), autoComplete: "new-password", required: true, minLength: 8 }) }), _jsx(Field, { label: t("confirm_pw"), children: _jsx("input", { type: "password", className: inp, value: c, onChange: (e) => setC(e.target.value), autoComplete: "new-password", required: true }) }), _jsx(Err, { msg: err }), _jsxs(Btn, { type: "submit", busy: busy, className: "w-full", children: [_jsx(KeyRound, { className: "h-4 w-4" }), t("change_pw")] })] }));
    return forced ? _jsx(AuthShell, { title: t("change_pw"), children: form }) : _jsx(Card, { className: "max-w-md", children: form });
}
/* ============================== STUDENT PORTAL ============================== */
function StudentApp() {
    const { t } = useT();
    const [me, setMe] = useState(null), [boot, setBoot] = useState(true), [tab, setTab] = useState("activities");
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
    return (_jsxs("div", { className: "min-h-screen bg-slate-50 pb-24", children: [_jsx("header", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur", children: _jsxs("div", { className: "mx-auto flex max-w-2xl items-center gap-3 px-4 py-3", children: [_jsx(Avatar, { url: me.photo_url, name: me.student_name }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "truncate text-sm font-semibold text-[#0f2a5c]", children: me.student_name }), _jsxs("p", { className: "text-xs text-slate-500", children: [me.classes.schools?.name ? me.classes.schools.name + " · " : "", me.classes.class_name, " ", me.classes.section, " \u00B7 ", t("roll"), " ", me.roll_number] })] }), _jsx(LangSwitch, {})] }) }), _jsxs("main", { className: "mx-auto max-w-2xl space-y-4 px-4 py-4", children: [tab === "activities" && _jsx(ActivitiesTab, {}), tab === "leave" && _jsx(LeaveTab, { me: me }), tab === "notices" && _jsx(NoticesStudent, {}), tab === "help" && _jsx(HelpTab, { role: "student" }), tab === "profile" && _jsx(ProfileTab, { me: me, onChanged: loadMe })] }), _jsx("nav", { className: "fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white", children: _jsx("div", { className: "mx-auto grid max-w-2xl grid-cols-5", children: tabs.map(([id, Icon, label]) => (_jsxs("button", { onClick: () => setTab(id), className: `flex flex-col items-center gap-1 py-3 text-xs font-medium ${tab === id ? "text-[#0f2a5c]" : "text-slate-400"}`, children: [_jsx(Icon, { className: "h-6 w-6" }), label] }, id))) }) })] }));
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
    return (_jsx(AuthShell, { title: t("student"), sub: t("app"), children: dir.loading && !dir.data ? _jsx(Spinner, {}) : dir.err ? _jsx(ErrorBox, { msg: dir.err, retry: dir.reload }) : (_jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: schoolId, onChange: (e) => { setSchoolId(e.target.value); setClassId(""); }, required: true, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: classId, onChange: (e) => setClassId(e.target.value), required: true, disabled: !schoolId, children: [_jsx("option", { value: "", children: t("select_class") }), classes.map((x) => _jsxs("option", { value: x.id, children: [x.class_name, " ", x.section] }, x.id))] }) }), _jsx(Field, { label: t("roll"), children: _jsx("input", { className: inp, inputMode: "numeric", value: roll, onChange: (e) => setRoll(e.target.value), required: true }) }), _jsxs("label", { className: "flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700", children: [_jsx("input", { type: "checkbox", checked: first, onChange: (e) => { setFirst(e.target.checked); setPw(""); setErr(""); }, className: "h-5 w-5" }), t("first_time")] }), !first && _jsx(Field, { label: t("password"), children: _jsx("input", { type: "password", className: inp, value: pw, onChange: (e) => setPw(e.target.value), autoComplete: "current-password", required: true }) }), first && (_jsxs("div", { className: "space-y-4 rounded-xl bg-blue-50 p-3", children: [_jsx("p", { className: "text-xs text-blue-900", children: t("first_nopw") }), _jsx(Field, { label: t("epid"), children: _jsx("input", { className: inp, value: epid, onChange: (e) => setEpid(e.target.value), required: true }) }), _jsx(Field, { label: t("dob"), children: _jsx("input", { type: "date", className: inp, value: dob, onChange: (e) => setDob(e.target.value), required: true }) })] })), _jsx(Err, { msg: err }), err && !first && _jsx("p", { className: "text-xs text-slate-600", children: t("login_hint") }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: t("login") })] })) }));
}
function ActivitiesTab() {
    const { t } = useT();
    const { data, loading, err, reload } = useLoad(() => api("student_activities", {}, "student"), []);
    const [openId, setOpenId] = useState(null);
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = data?.activities ?? [];
    if (!list.length)
        return _jsx(Empty, { text: t("no_activities") });
    const open = list.find((a) => a.id === openId);
    return (_jsxs(_Fragment, { children: [list.map((a) => (_jsxs("div", { role: "button", tabIndex: 0, onClick: () => setOpenId(a.id), onKeyDown: (e) => { if (e.key === "Enter")
                    setOpenId(a.id); }, className: "block w-full cursor-pointer rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-200 active:bg-slate-50", children: [_jsxs("div", { className: "mb-2 flex flex-wrap items-center gap-2", children: [a.submission ? _jsx(Chip, { tone: "green", children: t("submitted") }) : _jsx(Chip, { tone: "amber", children: t("pending") }), a.submission?.is_late && _jsx(Chip, { tone: "red", children: t("late") }), a.status === "closed" && _jsx(Chip, { tone: "slate", children: t("closed") })] }), _jsx("h3", { className: "font-semibold text-[#0f2a5c]", children: a.title }), _jsx(Txt, { className: "mt-1 line-clamp-2 text-sm text-slate-600", text: a.description }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] })] }, a.id))), open && _jsx(ActivityModal, { a: open, onClose: () => setOpenId(null), onChanged: reload })] }));
}
function ActivityModal({ a, onClose, onChanged }) {
    const { t } = useT();
    const [file, setFile] = useState(null), [ferr, setFerr] = useState(null), [desc, setDesc] = useState("");
    const [pct, setPct] = useState(0), [busy, setBusy] = useState(false), [err, setErr] = useState("");
    const pick = (f_) => { const f = fixType(f_); setFile(f); setFerr(f ? checkFile(f, IMG, 10) : null); setErr(""); };
    const go = async (e) => {
        e.preventDefault();
        setErr("");
        if (!file || ferr)
            return setErr(ferr || t("choose_file"));
        setBusy(true);
        setPct(0);
        try {
            const path = await uploadFile("submission", file, file.name, "student", setPct);
            await api("submit_activity", { activity_id: a.id, screenshot_path: path, description: desc }, "student");
            notify(t("done_shot"));
            setFile(null);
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
    return (_jsx(Modal, { title: a.title, onClose: onClose, children: _jsxs("div", { className: "space-y-4 text-sm", children: [_jsx(Txt, { className: "text-slate-700", text: a.description }), a.instructions && _jsxs("div", { children: [_jsx("p", { className: "mb-1 font-semibold text-slate-800", children: t("instructions") }), _jsx(Txt, { className: "text-slate-700", text: a.instructions })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] }), a.reference_url && _jsxs("a", { href: a.reference_url, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 text-blue-800 underline", children: [_jsx(FileText, { className: "h-4 w-4" }), a.reference_file_name || t("reference")] }), a.submission && (_jsxs("div", { className: "rounded-xl bg-emerald-50 p-3", children: [_jsxs("p", { className: "mb-2 flex items-center gap-2 font-semibold text-emerald-700", children: [_jsx(CheckCircle2, { className: "h-4 w-4" }), t("submitted"), " \u00B7 ", fmtDT(a.submission.submitted_at), " ", a.submission.is_late && _jsx(Chip, { tone: "red", children: t("late") })] }), a.submission.screenshot_url && _jsx("img", { src: a.submission.screenshot_url, alt: "", className: "max-h-60 rounded-lg" })] })), a.can_submit && (_jsxs("form", { onSubmit: go, className: "space-y-3 border-t border-slate-200 pt-4", children: [_jsx("h4", { className: "font-semibold text-[#0f2a5c]", children: a.submission ? t("resubmit") : t("upload_shot") }), _jsx(FilePick, { label: t("upload_shot"), hint: t("img_rules"), accept: IMG.join(","), onPick: pick, file: file, error: ferr }), _jsx(Field, { label: `${t("description")} (${t("optional")})`, children: _jsx("textarea", { className: inp, rows: 2, maxLength: 1000, value: desc, onChange: (e) => setDesc(e.target.value) }) }), busy && _jsxs("div", { children: [_jsxs("p", { className: "mb-1 text-xs text-slate-500", children: [t("uploading"), " ", pct, "%"] }), _jsx(Progress, { pct: pct })] }), _jsx(Err, { msg: err }), _jsxs(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: [_jsx(Upload, { className: "h-4 w-4" }), t("submit")] })] })), !a.can_submit && !a.submission && _jsx(Chip, { tone: "slate", children: t("closed") }), _jsx(DoubtsSection, { a: a })] }) }));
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
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsx("p", { className: "mb-2 text-xs font-semibold uppercase text-slate-500", children: t("auto_info") }), _jsxs("div", { className: "grid grid-cols-2 gap-2 text-sm", children: [_jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("name") }), _jsx("p", { className: "font-medium", children: me.student_name })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("father") }), _jsx("p", { className: "font-medium", children: me.father_name })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("school") }), _jsx("p", { className: "font-medium", children: me.classes.schools?.name ?? "" })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("class") }), _jsxs("p", { className: "font-medium", children: [me.classes.class_name, " ", me.classes.section] })] }), _jsxs("div", { children: [_jsx("span", { className: "text-slate-500", children: t("roll") }), _jsx("p", { className: "font-medium", children: me.roll_number })] })] })] }), done && (_jsxs("div", { className: "rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800", children: [_jsxs("p", { className: "flex items-center gap-2 font-semibold", children: [_jsx(CheckCircle2, { className: "h-5 w-5" }), t("done_leave")] }), _jsxs("p", { className: "mt-1", children: [t("app_id"), ": ", _jsxs("b", { children: ["#", String(done.id).slice(0, 8).toUpperCase()] }), " \u00B7 ", fmtDT(done.submitted_at)] })] })), _jsx(Card, { children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("subject"), children: _jsx("input", { className: inp, value: f.subject, maxLength: 150, onChange: (e) => setF({ ...f, subject: e.target.value }), required: true, minLength: 3 }) }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsx(Field, { label: t("start"), children: _jsx("input", { type: "date", className: `${inp} min-w-0 !px-2 text-sm`, value: f.start, onChange: (e) => setF({ ...f, start: e.target.value }), required: true }) }), _jsx(Field, { label: t("end"), children: _jsx("input", { type: "date", className: `${inp} min-w-0 !px-2 text-sm`, min: f.start, value: f.end, onChange: (e) => setF({ ...f, end: e.target.value }), required: true }) })] }), _jsx(Field, { label: t("reason"), children: _jsx("textarea", { className: inp, rows: 4, maxLength: 2000, value: f.reason, onChange: (e) => setF({ ...f, reason: e.target.value }), required: true, minLength: 5 }) }), _jsx(FilePick, { label: `${t("attachment")} (${t("optional")})`, hint: t("file_rules"), accept: IMG_PDF.join(","), onPick: pick, file: file, error: ferr }), busy && _jsxs("div", { children: [_jsxs("p", { className: "mb-1 text-xs text-slate-500", children: [t("uploading"), " ", pct, "%"] }), _jsx(Progress, { pct: pct })] }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full py-4 text-base", children: t("submit") })] }) }), _jsx("h2", { className: "pt-2 text-base font-semibold text-[#0f2a5c]", children: t("my_leaves") }), hist.loading && !hist.data ? _jsx(Spinner, {}) : hist.err ? _jsx(ErrorBox, { msg: hist.err, retry: hist.reload }) : !leaves.length ? _jsx(Empty, { text: t("no_leaves") }) : leaves.map((l) => (_jsxs(Card, { children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsx("h3", { className: "font-semibold", children: l.subject }), _jsxs("span", { className: "text-xs text-slate-400", children: ["#", String(l.id).slice(0, 8).toUpperCase()] })] }), _jsxs("p", { className: "text-sm text-slate-600", children: [fmtD(l.leave_start_date), " \u2192 ", fmtD(l.leave_end_date)] }), _jsx(Txt, { className: "mt-1 text-sm text-slate-600", text: l.reason }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [fmtDT(l.submitted_at), l.attachment_url && _jsxs(_Fragment, { children: [" \u00B7 ", _jsx("a", { className: "text-blue-800 underline", href: l.attachment_url, target: "_blank", rel: "noreferrer", children: t("view") })] })] })] }, l.id)))] }));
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
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsxs("div", { className: "mb-4 flex items-center gap-4", children: [_jsx(Avatar, { url: me.photo_url, name: me.student_name, size: 72 }), _jsxs("div", { children: [_jsx("p", { className: "text-lg font-semibold text-[#0f2a5c]", children: me.student_name }), _jsxs("p", { className: "text-sm text-slate-500", children: [me.classes.class_name, " ", me.classes.section] })] })] }), _jsx("dl", { className: "grid grid-cols-2 gap-3 text-sm", children: rows.map(([k, v]) => (_jsxs("div", { children: [_jsx("dt", { className: "text-slate-500", children: k }), _jsx("dd", { className: "font-medium", children: v })] }, k))) })] }), _jsx(Card, { children: _jsxs("form", { onSubmit: go, className: "space-y-4", children: [_jsx(Field, { label: t("mobile"), children: _jsx("input", { className: inp, inputMode: "numeric", value: mobile, onChange: (e) => setMobile(e.target.value), required: true }) }), _jsx(FilePick, { label: `${t("photo")} (${t("optional")})`, hint: "JPG / PNG / WEBP", accept: IMG.join(","), onPick: pick, file: photo, error: ferr }), busy && photo && _jsx(Progress, { pct: pct }), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("update_details") })] }) }), _jsx("p", { className: "rounded-xl bg-blue-50 p-3 text-xs text-blue-900", children: t("storage_note") }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsxs(Btn, { variant: "ghost", onClick: () => setShowPw(!showPw), children: [_jsx(KeyRound, { className: "h-4 w-4" }), t("change_pw")] }), _jsxs(Btn, { variant: "ghost", onClick: () => { localStorage.removeItem(TOKEN_KEY.student); location.reload(); }, children: [_jsx(LogOut, { className: "h-4 w-4" }), t("logout")] })] }), showPw && _jsx(ChangePassword, { role: "student", onDone: () => setShowPw(false) })] }));
}
/* ========================= TEACHER / ADMIN PORTAL ========================= */
function StaffApp({ portal }) {
    const { t } = useT();
    const [me, setMe] = useState(null), [boot, setBoot] = useState(true), [setup, setSetup] = useState(false);
    const load = useCallback(async () => {
        try {
            if (sessionStorage.getItem(TOKEN_KEY.staff))
                setMe((await api("staff_me")).staff);
            else if (portal === "admin")
                setSetup((await api("setup_status")).needsSetup);
        }
        catch { /* show login */ }
        setBoot(false);
    }, [portal]);
    useEffect(() => { load(); }, [load]);
    const logout = () => { sessionStorage.removeItem(TOKEN_KEY.staff); location.reload(); };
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
            sessionStorage.setItem(TOKEN_KEY.staff, r.token);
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
const ScopeCtx = createContext({ me: null, classes: [], schools: [], reload: () => { } });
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
    const [page, setPage] = useState("dashboard"), [menu, setMenu] = useState(false);
    const isAdmin = me.role === "admin";
    const sc = useLoad(() => api("my_classes"), []);
    const nav = [
        ["dashboard", LayoutDashboard, t("dashboard")], ["activities", ClipboardList, t("activities")], ["leaves", CalendarDays, t("leaves")],
        ["submissions", ImageIcon, t("submissions")], ["doubts", MessageSquare, t("doubts")], ["students", Users, t("students")], ["schools", Building2, isAdmin ? t("schools_classes") : t("my_classes_nav")],
        ...(isAdmin ? [["staff", UserCog, t("staff")], ["tickets", LifeBuoy, t("tickets")]] : [["help", LifeBuoy, t("help")]]), ["notices", Bell, t("notices")],
        ...(isAdmin ? [["monitor", Activity, t("monitor")], ["backup", Database, t("backup_reset")]] : []),
        ["password", KeyRound, t("change_pw")],
    ];
    const ctx = { me, classes: sc.data?.classes ?? [], schools: sc.data?.schools ?? [], reload: sc.reload };
    const sidebar = (_jsxs("div", { className: "flex h-full flex-col overflow-y-auto bg-[#0f2a5c] p-4 text-white", children: [_jsxs("div", { className: "mb-6 flex items-center gap-3", children: [_jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-white/10", children: _jsx(GraduationCap, { className: "h-6 w-6" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "text-sm font-bold", children: t(portal) }), _jsxs("p", { className: "truncate text-xs text-blue-200", children: [me.name, me.school_name ? ` · ${me.school_name}` : ""] })] })] }), _jsx("nav", { className: "flex-1 space-y-1", children: nav.map(([id, Icon, label]) => (_jsxs("button", { onClick: () => { setPage(id); setMenu(false); }, className: `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${page === id ? "bg-white text-[#0f2a5c]" : "text-blue-100 hover:bg-white/10"}`, children: [_jsx(Icon, { className: "h-5 w-5" }), label] }, id))) }), _jsxs("button", { onClick: logout, className: "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-blue-100 hover:bg-white/10", children: [_jsx(LogOut, { className: "h-5 w-5" }), t("logout")] })] }));
    return (_jsxs("div", { className: "min-h-screen bg-slate-50 lg:pl-64", children: [_jsx("aside", { className: "fixed inset-y-0 left-0 hidden w-64 lg:block", children: sidebar }), menu && _jsx("div", { className: "fixed inset-0 z-40 lg:hidden", onClick: () => setMenu(false), children: _jsx("div", { className: "h-full w-64", onClick: (e) => e.stopPropagation(), children: sidebar }) }), _jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3", children: [_jsx("button", { className: "rounded-lg p-1 lg:hidden", onClick: () => setMenu(true), "aria-label": "menu", children: _jsx(Menu, { className: "h-6 w-6" }) }), _jsx("h1", { className: "text-base font-semibold text-[#0f2a5c]", children: nav.find((n) => n[0] === page)?.[2] }), _jsx(LangSwitch, {})] }), _jsx("main", { className: "mx-auto max-w-6xl space-y-4 p-4", children: sc.loading && !sc.data ? _jsx(Spinner, {}) : sc.err ? _jsx(ErrorBox, { msg: sc.err, retry: sc.reload }) : (_jsxs(ScopeCtx.Provider, { value: ctx, children: [!isAdmin && ctx.classes.length === 0 && _jsx("p", { className: "rounded-xl bg-amber-50 p-3 text-sm text-amber-800", children: t("no_class_access") }), page === "dashboard" && _jsx(DashboardPage, {}), page === "activities" && _jsx(ActivitiesAdmin, {}), page === "leaves" && _jsx(LeavesPage, {}), page === "submissions" && _jsx(SubmissionsPage, {}), page === "doubts" && _jsx(DoubtsPage, {}), page === "students" && _jsx(StudentsPage, { isAdmin: isAdmin }), page === "schools" && _jsx(SchoolsPage, {}), page === "staff" && isAdmin && _jsx(StaffPage, {}), page === "tickets" && isAdmin && _jsx(AdminTickets, {}), page === "notices" && _jsx(NoticesPage, {}), page === "monitor" && isAdmin && _jsx(MonitorPage, {}), page === "backup" && isAdmin && _jsx(BackupPage, {}), page === "help" && !isAdmin && _jsx(HelpTab, { role: "staff" }), page === "password" && _jsx(ChangePassword, { role: "staff", onDone: () => { } })] })) })] }));
}
function StatCard({ label, n, Icon, tone = "blue" }) {
    const c = { blue: "bg-blue-50 text-blue-800", pink: "bg-pink-50 text-pink-700", emerald: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", violet: "bg-violet-50 text-violet-700" }[tone];
    return (_jsxs(Card, { className: "flex h-full flex-col justify-between", children: [_jsx("div", { className: `mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${c}`, children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-3xl font-bold leading-none text-[#0f2a5c]", children: n ?? 0 }), _jsx("p", { className: "mt-1 text-sm text-slate-500", children: label })] })] }));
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
    const total = Math.max(1, data.students ?? 0);
    return (_jsxs("div", { className: "space-y-4", children: [isAdmin && (_jsx("div", { className: "max-w-xs", children: _jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: school, onChange: (e) => setSchool(e.target.value), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }) })), _jsxs("div", { className: "grid grid-cols-2 gap-4 lg:grid-cols-4", children: [_jsx(StatCard, { label: t("tot_students"), n: data.students, Icon: Users }), _jsx(StatCard, { label: t("boys"), n: male, Icon: User, tone: "blue" }), _jsx(StatCard, { label: t("girls"), n: female, Icon: User, tone: "pink" }), _jsx(StatCard, { label: t("others"), n: rest, Icon: User, tone: "violet" }), isAdmin && _jsx(StatCard, { label: t("tot_schools"), n: data.schools, Icon: Building2, tone: "emerald" }), isAdmin && _jsx(StatCard, { label: t("tot_classes"), n: data.classes, Icon: ClipboardList, tone: "amber" }), isAdmin && _jsx(StatCard, { label: t("tot_teachers"), n: data.teachers, Icon: UserCog, tone: "emerald" }), isAdmin && _jsx(StatCard, { label: t("open_tk"), n: data.open_tickets, Icon: LifeBuoy, tone: "amber" }), _jsx(StatCard, { label: t("tot_leaves"), n: data.leaves, Icon: CalendarDays }), _jsx(StatCard, { label: t("tot_acts"), n: data.activities, Icon: ClipboardList, tone: "emerald" }), _jsx(StatCard, { label: t("tot_subs"), n: data.submissions, Icon: ImageIcon, tone: "violet" })] }), _jsxs(Card, { children: [_jsx("p", { className: "mb-3 text-sm font-semibold text-[#0f2a5c]", children: t("gender") }), _jsxs("div", { className: "flex h-4 overflow-hidden rounded-full bg-slate-100", children: [_jsx("div", { className: "bg-blue-600", style: { width: `${(male / total) * 100}%` } }), _jsx("div", { className: "bg-pink-500", style: { width: `${(female / total) * 100}%` } }), _jsx("div", { className: "bg-violet-400", style: { width: `${(rest / total) * 100}%` } })] }), _jsxs("div", { className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600", children: [_jsxs("span", { children: [_jsx("b", { className: "text-blue-600", children: "\u25CF" }), " ", t("g_male"), " ", male] }), _jsxs("span", { children: [_jsx("b", { className: "text-pink-500", children: "\u25CF" }), " ", t("g_female"), " ", female] }), _jsxs("span", { children: [_jsx("b", { className: "text-violet-400", children: "\u25CF" }), " ", t("others"), " ", rest] })] })] })] }));
}
const AS_TONE = { draft: "slate", published: "green", completed: "blue", closed: "amber", archived: "slate" };
function ActivitiesAdmin() {
    const { t } = useT();
    const { me, schools } = useScope();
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
    if (loading && !data)
        return _jsx(Spinner, {});
    if (err)
        return _jsx(ErrorBox, { msg: err, retry: reload });
    const list = (data?.activities ?? []).filter((a) => showArch || a.status !== "archived");
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 [&>*]:self-end", children: [_jsxs(Btn, { onClick: () => setEdit({}), className: "mb-px", children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_act")] }), _jsx(ScopePicker, { value: scope, onChange: setScope }), _jsxs("label", { className: "flex items-center gap-2 pb-3 text-sm text-slate-600", children: [_jsx("input", { type: "checkbox", checked: showArch, onChange: (e) => setShowArch(e.target.checked) }), t("show_archived")] })] }), !list.length ? _jsx(Empty, { text: t("no_activities") }) : (_jsx("div", { className: "grid items-stretch gap-4 md:grid-cols-2", children: list.map((a) => (_jsxs(Card, { className: "flex h-full flex-col", children: [_jsxs("div", { className: "mb-2 flex min-h-[28px] items-start justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: AS_TONE[a.status] ?? "slate", children: t("st_" + a.status) }), _jsxs(Chip, { tone: "blue", children: [a.submission_count, " ", t("submissions")] }), a.allow_resubmit && _jsx(Chip, { tone: "slate", children: "\u21BB" }), !a.can_edit && _jsx(Chip, { tone: "amber", children: t("locked") })] }), _jsx(Kebab, { items: [
                                        { label: t("edit"), onClick: () => setEdit(a), hidden: !a.can_edit },
                                        { label: t("publish"), onClick: () => setStatus(a, "published"), hidden: !(a.can_edit && a.status === "draft") },
                                        { label: t("complete_act"), onClick: () => setStatus(a, "completed"), hidden: !(a.can_edit && a.status === "published") },
                                        { label: t("close_act"), onClick: () => setStatus(a, "closed", t("confirm_close")), hidden: !(a.can_edit && a.status === "published") },
                                        { label: t("reopen"), onClick: () => setStatus(a, "published"), hidden: !(a.can_edit && (a.status === "closed" || a.status === "completed")) },
                                        { label: t("reopen"), onClick: () => setStatus(a, "closed"), hidden: !(a.can_edit && a.status === "archived" && me?.role === "admin") },
                                        { label: t("archive"), onClick: () => setStatus(a, "archived", t("confirm_archive")), hidden: !(a.can_edit && a.status !== "archived") },
                                        { label: t("delete"), del: { kind: "activity", id: a.id, label: a.title, onDone: reload } },
                                    ] })] }), _jsx("h3", { className: "text-base font-semibold leading-snug text-[#0f2a5c]", children: a.title }), _jsx(Txt, { className: "mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600", text: a.description }), _jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: (a.classes ?? []).map((c) => _jsx(Chip, { tone: "slate", children: classLabel(c, withSchool) }, c.id)) }), (a.siblings ?? []).length > 0 && _jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500", children: [t("other_classes"), ": ", a.siblings.map((x) => _jsxs(Chip, { tone: AS_TONE[x.status] ?? "slate", children: [x.label, " \u00B7 ", t("st_" + x.status)] }, x.id))] }), _jsxs("p", { className: "mt-2 text-xs text-slate-500", children: [t("posted"), ": ", fmtD(a.created_at), a.start_at ? ` · ${t("starts")}: ${fmtDT(a.start_at)}` : "", a.deadline ? ` · ${t("deadline")}: ${fmtDT(a.deadline)}` : ""] })] }, a.id))) })), edit && _jsx(ActivityForm, { a: edit, onClose: () => setEdit(null), onSaved: () => { setEdit(null); reload(); } })] }));
}
function ActivityForm({ a, onClose, onSaved }) {
    const { t } = useT();
    const { me, classes, schools } = useScope();
    const [f, setF] = useState({ title: a.title ?? "", description: a.description ?? "", instructions: a.instructions ?? "", deadline: toLocalInput(a.deadline), start_at: toLocalInput(a.start_at), allow_resubmit: !!a.allow_resubmit });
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
    return (_jsx(Modal, { title: a.id ? t("edit") : t("new_act"), onClose: onClose, children: _jsxs("form", { onSubmit: (e) => go(e), className: "space-y-4", children: [_jsx(Field, { label: t("title"), children: _jsx("input", { className: inp, value: f.title, maxLength: 150, onChange: (e) => setF({ ...f, title: e.target.value }), required: true, minLength: 3 }) }), _jsxs(Field, { label: t("description"), children: [_jsx("textarea", { className: inp, rows: 3, value: f.description, onChange: (e) => setF({ ...f, description: e.target.value }), required: true }), _jsx(LinkHint, {})] }), _jsx(Field, { label: `${t("instructions")} (${t("optional")})`, children: _jsx("textarea", { className: inp, rows: 3, value: f.instructions, onChange: (e) => setF({ ...f, instructions: e.target.value }) }) }), !a.id && _jsx(Field, { label: t("send_to"), hint: t("separate_note"), children: _jsxs("div", { className: "max-h-48 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3", children: [classes.map((c) => (_jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", className: "h-4 w-4", checked: picked.includes(c.id), onChange: () => toggle(c.id) }), classLabel(c, withSchool)] }, c.id))), !classes.length && _jsx("p", { className: "text-xs text-slate-500", children: t("no_classes_yet") })] }) }), a.id && _jsx("p", { className: "rounded-xl bg-slate-50 p-3 text-sm text-slate-600", children: (a.classes ?? []).map((c) => classLabel(c, withSchool)).join(", ") }), _jsx(Field, { label: `${t("start_date")} (IST)`, children: _jsx("input", { type: "datetime-local", className: inp, value: f.start_at, onChange: (e) => setF({ ...f, start_at: e.target.value }) }) }), _jsx(Field, { label: `${t("deadline")} (${t("optional")}) (IST)`, children: _jsx("input", { type: "datetime-local", className: inp, value: f.deadline, onChange: (e) => setF({ ...f, deadline: e.target.value }) }) }), _jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", checked: f.allow_resubmit, onChange: (e) => setF({ ...f, allow_resubmit: e.target.checked }), className: "h-4 w-4" }), t("allow_resub")] }), _jsx(FilePick, { label: `${t("reference")} (${t("optional")})`, hint: "JPG, PNG, WEBP, PDF, DOCX \u00B7 max 10 MB", accept: REF_TYPES.join(","), onPick: pick, file: file, error: ferr }), a.reference_url && !file && _jsxs("label", { className: "flex items-center gap-2 text-sm text-slate-600", children: [_jsx("input", { type: "checkbox", checked: removeRef, onChange: (e) => setRemoveRef(e.target.checked) }), "Remove current file (", a.reference_file_name, ")"] }), busy && file && _jsx(Progress, { pct: pct }), _jsx(Err, { msg: err }), _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsx(Btn, { type: "submit", busy: busy, className: "flex-1", children: a.id ? t("save") : t("publish") }), !a.id && _jsx(Btn, { type: "button", variant: "ghost", disabled: busy, onClick: (e) => go(e, true), children: t("save_draft") }), _jsx(Btn, { type: "button", variant: "ghost", onClick: onClose, children: t("cancel") })] })] }) }));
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
    return (_jsxs(_Fragment, { children: [_jsxs("form", { onSubmit: (e) => { e.preventDefault(); setQApplied(q.trim()); }, className: "flex flex-wrap items-end gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200", children: [_jsxs("div", { className: "relative min-w-[200px] flex-1", children: [_jsx(Search, { className: "absolute left-3 top-3.5 h-4 w-4 text-slate-400" }), _jsx("input", { className: `${inp} pl-9`, placeholder: t("search"), value: q, onChange: (e) => setQ(e.target.value) })] }), _jsx(ScopePicker, { value: scope, onChange: setScope }), _jsx(Btn, { type: "submit", children: t("apply") })] }), _jsxs(Card, { children: [_jsxs("div", { className: "mb-3 flex items-center justify-between gap-2", children: [_jsx("button", { type: "button", onClick: () => shift(-1), "aria-label": "previous month", className: "rounded-full p-2 hover:bg-slate-100", children: _jsx(ChevronLeft, { className: "h-5 w-5" }) }), _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "font-semibold text-[#0f2a5c]", children: monthLabel }), _jsx("button", { type: "button", onClick: goToday, className: "text-xs text-blue-800 underline", children: t("today") })] }), _jsx("button", { type: "button", onClick: () => shift(1), "aria-label": "next month", className: "rounded-full p-2 hover:bg-slate-100", children: _jsx(ChevronRight, { className: "h-5 w-5" }) })] }), _jsx("div", { ref: stripRef, className: "relative flex gap-2 overflow-x-auto pb-2", children: days.map((d) => {
                            const iso = isoDay(ym.y, ym.m, d), n = countOn(iso), on = iso === selDate;
                            const wd = new Date(ym.y, ym.m, d).toLocaleDateString("en-IN", { weekday: "short" });
                            return (_jsxs("button", { type: "button", "data-sel": on ? "1" : "0", onClick: () => setSelDate(iso), className: `flex min-w-[56px] shrink-0 flex-col items-center rounded-2xl px-2 py-2 text-sm ring-1 ${on ? "bg-[#0f2a5c] text-white ring-[#0f2a5c]" : iso === todayIso ? "bg-blue-50 text-blue-900 ring-blue-300" : "bg-white text-slate-700 ring-slate-200"}`, children: [_jsx("span", { className: "text-[11px] opacity-80", children: wd }), _jsx("span", { className: "text-lg font-semibold", children: d }), _jsx("span", { className: `mt-1 min-w-[22px] rounded-full px-1.5 text-[11px] font-semibold ${n ? (on ? "bg-white text-[#0f2a5c]" : "bg-amber-100 text-amber-800") : "opacity-0"}`, children: n })] }, d));
                        }) })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [_jsxs("p", { className: "text-sm font-semibold text-slate-700", children: [dayList.length, " ", t("apps_on"), " ", fmtD(selDate)] }), list.length > 0 && _jsxs(Btn, { variant: "ghost", className: "!px-3 !py-2", onClick: () => exportCsv(`leaves_${from.slice(0, 7)}.csv`, ["Student", "Father", "Roll", "School", "Class", "Section", "From", "To", "Subject", "Reason", "Submitted at"], list.map((l) => [l.student_name_snapshot, l.father_name_snapshot, l.roll_number_snapshot, l.school_snapshot, l.class_snapshot, l.section_snapshot, l.leave_start_date, l.leave_end_date, l.subject, l.reason, l.submitted_at])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] })] }), loading && !data ? _jsx(Spinner, {}) : err ? _jsx(ErrorBox, { msg: err, retry: reload }) : !dayList.length ? _jsx(Empty, { text: t("no_leaves_day") }) : dayList.map((l) => (_jsxs("button", { type: "button", onClick: () => setSel(l), className: "flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-slate-200 hover:ring-blue-400", children: [_jsx(Avatar, { url: l.photo_url, name: l.student_name_snapshot, size: 44 }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("p", { className: "truncate font-semibold", children: [l.student_name_snapshot, " ", _jsxs("span", { className: "font-normal text-slate-500", children: ["\u00B7 ", t("roll"), " ", l.roll_number_snapshot] })] }), _jsx("p", { className: "truncate text-sm text-slate-600", children: l.subject }), _jsxs("p", { className: "truncate text-xs text-slate-500", children: [l.school_snapshot ? l.school_snapshot + " · " : "", l.class_snapshot, " ", l.section_snapshot, " \u00B7 ", fmtD(l.leave_start_date), " \u2192 ", fmtD(l.leave_end_date)] })] })] }, l.id))), sel && (_jsx(Modal, { title: sel.subject, onClose: () => setSel(null), wide: true, children: _jsxs("div", { className: "space-y-4 text-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Avatar, { url: sel.photo_url, name: sel.student_name_snapshot, size: 56 }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: sel.student_name_snapshot }), _jsx("p", { className: "text-slate-500", children: sel.father_name_snapshot })] })] }), _jsx("dl", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [[t("school"), sel.school_snapshot ?? "-"], [t("class"), `${sel.class_snapshot} ${sel.section_snapshot}`], [t("roll"), sel.roll_number_snapshot], [t("epid"), sel.e_punjab_id_snapshot], [t("mobile"), sel.mobile_number ?? "-"], [t("start"), fmtD(sel.leave_start_date)], [t("end"), fmtD(sel.leave_end_date)], [t("submitted_on"), fmtDT(sel.submitted_at)], [t("app_id"), "#" + String(sel.id).slice(0, 8).toUpperCase()]].map(([k, v]) => (_jsxs("div", { children: [_jsx("dt", { className: "text-slate-500", children: k }), _jsx("dd", { className: "font-medium", children: v })] }, k))) }), _jsxs("div", { children: [_jsx("p", { className: "text-slate-500", children: t("reason") }), _jsx(Txt, { text: sel.reason })] }), _jsx("div", { className: "flex justify-end", children: _jsx(Kebab, { items: [{ label: t("delete"), del: { kind: "leave", id: sel.id, label: `${sel.student_name_snapshot} · ${sel.subject}`, onDone: () => { setSel(null); reload(); } } }] }) }), sel.attachment_url && (_jsxs("div", { className: "space-y-2", children: [/\.(jpg|png|webp)$/i.test(sel.attachment_path) && _jsx("img", { src: sel.attachment_url, alt: "", className: "max-h-96 rounded-xl" }), _jsxs("div", { className: "flex gap-3", children: [_jsxs("a", { className: "inline-flex items-center gap-2 text-blue-800 underline", href: sel.attachment_url, target: "_blank", rel: "noreferrer", children: [_jsx(FileText, { className: "h-4 w-4" }), t("view")] }), _jsxs("button", { className: "inline-flex items-center gap-2 text-blue-800 underline", onClick: () => saveAs(sel.attachment_url, safeName(`leave_${sel.roll_number_snapshot}_${sel.student_name_snapshot}`) + "." + extOf(sel.attachment_path)), children: [_jsx(Download, { className: "h-4 w-4" }), t("download")] })] })] }))] }) }))] }));
}
function SubmissionsPage() {
    const { t } = useT();
    const [scope, setScope] = useState({ school_id: "", class_id: "" });
    const acts = useLoad(() => api("activities_list", scope), [scope.school_id, scope.class_id]);
    const [flt, setFlt] = useState({ q: "", activity_id: "" }), [actId, setActId] = useState(""), [sel, setSel] = useState(null), [zipBusy, setZipBusy] = useState(false);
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
    return (_jsxs(_Fragment, { children: [_jsxs(Filters, { onApply: (q) => setFlt({ q, activity_id: actId }), children: [_jsx(ScopePicker, { value: scope, onChange: (v) => { setScope(v); setActId(""); setFlt((f) => ({ ...f, activity_id: "" })); } }), _jsx(Field, { label: t("activities"), children: _jsxs("select", { className: inp, value: actId, onChange: (e) => setActId(e.target.value), children: [_jsx("option", { value: "", children: t("all_acts") }), (acts.data?.activities ?? []).map((a) => _jsx("option", { value: a.id, children: a.title }, a.id))] }) })] }), list.length > 0 && _jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [_jsxs(Btn, { variant: "ghost", onClick: () => exportCsv("submissions.csv", ["Student", "Roll", "School", "Class", "Section", "Activity", "Submitted at", "Late"], list.map((x) => [x.student_name_snapshot, x.roll_number_snapshot, x.school_snapshot, x.class_snapshot, x.section_snapshot, x.activity_title, x.submitted_at, x.is_late ? "yes" : "no"])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] }), _jsxs(Btn, { variant: "ghost", busy: zipBusy, onClick: zip, children: [_jsx(Download, { className: "h-4 w-4" }), t("download_zip"), " (", list.length, ")"] })] }), loading && !data ? _jsx(Spinner, {}) : err ? _jsx(ErrorBox, { msg: err, retry: reload }) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4", children: list.map((s) => (_jsxs("button", { onClick: () => setSel(s), className: "overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-slate-200 hover:ring-blue-400", children: [s.screenshot_url ? _jsx("img", { src: s.screenshot_url, alt: "", loading: "lazy", className: "aspect-[4/3] w-full bg-slate-100 object-cover" }) : _jsx("div", { className: "aspect-[4/3] bg-slate-100" }), _jsxs("div", { className: "space-y-1 p-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Avatar, { url: s.photo_url, name: s.student_name_snapshot, size: 24 }), _jsx("p", { className: "truncate text-sm font-semibold", children: s.student_name_snapshot })] }), _jsxs("p", { className: "truncate text-xs text-slate-500", children: [s.class_snapshot, " ", s.section_snapshot, " \u00B7 ", t("roll"), " ", s.roll_number_snapshot, " \u00B7 ", s.activity_title] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-xs text-slate-400", children: fmtDT(s.submitted_at) }), s.is_late && _jsx(Chip, { tone: "red", children: t("late") })] })] })] }, s.id))) })), sel && (_jsx(Modal, { title: sel.student_name_snapshot, onClose: () => setSel(null), wide: true, children: _jsxs("div", { className: "space-y-3 text-sm", children: [sel.screenshot_url && _jsx("img", { src: sel.screenshot_url, alt: "", className: "mx-auto max-h-[60vh] rounded-xl" }), _jsxs("p", { className: "text-slate-600", children: [sel.activity_title, " \u00B7 ", sel.school_snapshot ? sel.school_snapshot + " · " : "", sel.class_snapshot, " ", sel.section_snapshot, " \u00B7 ", t("roll"), " ", sel.roll_number_snapshot, " \u00B7 ", t("epid"), " ", sel.e_punjab_id_snapshot, " \u00B7 ", sel.father_name, " \u00B7 ", sel.mobile_number] }), _jsxs("p", { children: [fmtDT(sel.submitted_at), " ", sel.is_late && _jsx(Chip, { tone: "red", children: t("late") })] }), sel.description && _jsx(Txt, { className: "rounded-xl bg-slate-50 p-3", text: sel.description }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [sel.screenshot_url && _jsxs(Btn, { onClick: () => saveAs(sel.screenshot_url, fname(sel)), children: [_jsx(Download, { className: "h-4 w-4" }), t("download")] }), _jsx(Kebab, { items: [{ label: t("delete"), del: { kind: "submission", id: sel.id, label: `${sel.student_name_snapshot} · ${sel.activity_title}`, onDone: () => { setSel(null); reload(); } } }] })] })] }) }))] }));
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
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-5", children: [_jsx(Field, { label: t("search"), children: _jsx("input", { className: inp, placeholder: t("search"), value: q, onChange: (e) => { setQ(e.target.value); setPg(1); } }) }), isAdmin && schools.length > 0 && (_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => sel("school_id", e.target.value), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) })), _jsx(Field, { label: t("class"), children: _jsxs("select", { className: inp, value: fl.class_name, onChange: (e) => sel("class_name", e.target.value), children: [_jsx("option", { value: "", children: t("all_classes") }), classNames.map((c) => _jsx("option", { value: c, children: c }, c))] }) }), _jsx(Field, { label: t("section"), children: _jsxs("select", { className: inp, value: fl.section, onChange: (e) => sel("section", e.target.value), children: [_jsx("option", { value: "", children: t("all_sections") }), sections.map((c) => _jsx("option", { value: c, children: c }, c))] }) }), _jsx(Field, { label: t("gender"), children: _jsxs("select", { className: inp, value: fl.gender, onChange: (e) => sel("gender", e.target.value), children: [_jsx("option", { value: "", children: t("all_genders") }), GENDER_KEYS.map((g) => _jsx("option", { value: g, children: t(GKEY[g]) }, g))] }) })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Btn, { onClick: () => setForm({ class_id: pre?.id ?? "", school_id: fl.school_id }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_student")] }), _jsxs(Btn, { variant: "ghost", onClick: () => setBulk(true), children: [_jsx(Upload, { className: "h-4 w-4" }), t("bulk")] }), list.length > 0 && _jsxs(Btn, { variant: "ghost", onClick: () => exportCsv("students.csv", ["Name", "Father", "School", "Class", "Section", "Roll", "Gender", "e-Punjab ID", "Mobile", "Active"], list.map((x) => [x.student_name, x.father_name, x.school_name, x.class_name, x.section, x.roll_number, x.gender, x.e_punjab_id, x.mobile_number, x.is_active ? "yes" : "no"])), children: [_jsx(Download, { className: "h-4 w-4" }), t("export_csv")] }), dirty && _jsxs(Btn, { variant: "ghost", onClick: () => { setFl(blank); setQ(""); setPg(1); }, children: [_jsx(X, { className: "h-4 w-4" }), t("reset_filters")] }), _jsxs("span", { className: "text-sm text-slate-500", children: [list.length, " ", t("students")] })] }), _jsx("p", { className: "text-xs text-slate-500", children: t("default_pw_note") }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200", children: _jsxs("table", { className: "w-full min-w-[900px] text-left text-sm", children: [_jsx("thead", { className: "bg-slate-50 text-xs uppercase text-slate-500", children: _jsx("tr", { children: [t("name"), t("father"), ...(showSchool ? [t("school")] : []), t("class"), t("section"), t("roll"), t("gender"), t("epid"), t("mobile"), ""].map((h, i) => _jsx("th", { className: "px-3 py-3", children: h }, i)) }) }), _jsx("tbody", { children: shown.map((x) => (_jsxs("tr", { className: "border-t border-slate-100", children: [_jsx("td", { className: "px-3 py-3", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Avatar, { url: x.photo_url, name: x.student_name, size: 32 }), x.student_name, !x.is_active && _jsx(Chip, { tone: "slate", children: t("inactive") })] }) }), _jsx("td", { className: "px-3 py-3", children: x.father_name }), showSchool && _jsx("td", { className: "px-3 py-3", children: x.school_name }), _jsx("td", { className: "px-3 py-3", children: x.class_name }), _jsx("td", { className: "px-3 py-3", children: x.section }), _jsx("td", { className: "px-3 py-3", children: x.roll_number }), _jsx("td", { className: "px-3 py-3", children: gLabel(t, x.gender) }), _jsx("td", { className: "px-3 py-3", children: x.e_punjab_id }), _jsx("td", { className: "px-3 py-3", children: x.mobile_number }), _jsx("td", { className: "px-3 py-3 text-right", children: _jsx(Kebab, { items: [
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
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-3", children: [_jsx(Field, { label: t("search"), children: _jsx("input", { className: inp, value: q, placeholder: t("search"), onChange: (e) => setQ(e.target.value) }) }), _jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => setFl({ ...fl, school_id: e.target.value }), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: fl.role, onChange: (e) => setFl({ ...fl, role: e.target.value }), children: [_jsx("option", { value: "", children: t("all_roles") }), _jsx("option", { value: "teacher", children: t("teacher") }), _jsx("option", { value: "admin", children: t("admin") })] }) })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsxs(Btn, { onClick: () => setAdd(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_staff")] }), (q || fl.school_id || fl.role) && _jsxs(Btn, { variant: "ghost", onClick: () => { setFl({ school_id: "", role: "" }); setQ(""); }, children: [_jsx(X, { className: "h-4 w-4" }), t("reset_filters")] })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("nothing") }) : (_jsx("div", { className: "grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-2", children: list.map((s) => (_jsxs(Card, { className: "flex h-full min-w-0 flex-col overflow-hidden", children: [_jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [_jsxs("div", { className: "min-w-0 max-w-full", children: [_jsx("p", { className: "break-words font-semibold", children: s.name }), _jsxs("p", { className: "break-all text-xs text-slate-500", children: ["@", s.username, s.school_name ? ` · ${s.school_name}` : ""] })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [_jsx(Chip, { tone: "blue", children: t(s.role) }), _jsx(Chip, { tone: "slate", children: gLabel(t, s.gender) }), _jsx(Chip, { tone: s.is_active ? "green" : "slate", children: s.is_active ? t("active") : t("inactive") }), _jsx(Kebab, { items: [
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
        if (f.role === "teacher" && !f.school_id)
            return setErr(t("select_school"));
        setBusy(true);
        try {
            await api("add_staff", { ...f, school_id: f.role === "teacher" ? f.school_id : undefined, class_ids: f.role === "teacher" ? picked : [] });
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
    return (_jsx(Modal, { title: t("add_staff"), onClose: onClose, children: _jsxs("form", { onSubmit: create, className: "space-y-4", children: [_jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: f.role, onChange: (e) => { setF({ ...f, role: e.target.value }); setPicked([]); }, children: [_jsx("option", { value: "teacher", children: t("teacher") }), _jsx("option", { value: "admin", children: t("admin") })] }) }), _jsx(Field, { label: t("staff_name"), children: _jsx("input", { className: inp, value: f.name, onChange: (e) => setF({ ...f, name: e.target.value }), required: true }) }), _jsx(Field, { label: t("username"), children: _jsx("input", { className: inp, value: f.username, autoCapitalize: "none", onChange: (e) => setF({ ...f, username: e.target.value }), required: true }) }), _jsx(GenderSelect, { value: f.gender, onChange: (v) => setF({ ...f, gender: v }) }), _jsx(Field, { label: t("password"), hint: "Min 8", children: _jsx("input", { type: "password", className: inp, value: f.password, onChange: (e) => setF({ ...f, password: e.target.value }), required: true, minLength: 8 }) }), f.role === "teacher" && (_jsxs(_Fragment, { children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: f.school_id, onChange: (e) => { setF({ ...f, school_id: e.target.value }); setPicked([]); }, required: true, children: [_jsx("option", { value: "", children: t("select_school") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("assign_classes"), children: _jsx(ClassChecks, { schoolId: f.school_id, picked: picked, setPicked: setPicked }) })] })), _jsx(Err, { msg: err }), _jsx(Btn, { type: "submit", busy: busy, className: "w-full", children: t("save") })] }) }));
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
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:grid-cols-3", children: [_jsx(Field, { label: t("school"), children: _jsxs("select", { className: inp, value: fl.school_id, onChange: (e) => setFl({ ...fl, school_id: e.target.value }), children: [_jsx("option", { value: "", children: t("all_schools") }), schools.map((x) => _jsx("option", { value: x.id, children: x.name }, x.id))] }) }), _jsx(Field, { label: t("role"), children: _jsxs("select", { className: inp, value: fl.user_role, onChange: (e) => setFl({ ...fl, user_role: e.target.value }), children: [_jsx("option", { value: "", children: t("all_roles") }), _jsx("option", { value: "student", children: t("student") }), _jsx("option", { value: "teacher", children: t("teacher") })] }) }), _jsx(Field, { label: t("st_label"), children: _jsxs("select", { className: inp, value: fl.status, onChange: (e) => setFl({ ...fl, status: e.target.value }), children: [_jsx("option", { value: "", children: t("all_status") }), ["open", "in_progress", "resolved", "closed"].map((x) => _jsx("option", { value: x, children: t("s_" + x) }, x))] }) })] }), loading && !data ? _jsx(Spinner, {}) : !(data?.tickets ?? []).length ? _jsx(Empty, { text: t("no_tickets") }) : data.tickets.map((k) => (_jsx("button", { onClick: () => setOpen(k.id), className: "block w-full text-left", children: _jsxs(Card, { className: "hover:ring-blue-300", children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsxs(Chip, { tone: "slate", children: ["#", k.ticket_no] }), _jsx(Chip, { tone: TK_TONE[k.status], children: t("s_" + k.status) }), _jsx(Chip, { tone: "slate", children: t("c_" + k.category) }), _jsx(Chip, { tone: "blue", children: t(k.user_role) })] }), _jsx("p", { className: "font-semibold text-[#0f2a5c]", children: k.subject }), _jsxs("p", { className: "text-xs text-slate-500", children: [k.user_name, k.school_name ? ` · ${k.school_name}` : "", " \u00B7 ", fmtTs(k.updated_at)] })] }) }, k.id)))] }));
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
        return (_jsxs(_Fragment, { children: [_jsxs(Btn, { onClick: () => setModal({ type: "class" }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_class")] }), !classes.length ? _jsx(Empty, { text: t("no_classes_yet") }) : (_jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: classes.map((c) => (_jsxs(Card, { children: [_jsx("p", { className: "text-xs text-slate-500", children: c.school_name }), _jsxs("p", { className: "text-lg font-semibold text-[#0f2a5c]", children: [c.class_name, " ", c.section] })] }, c.id))) })), modal?.type === "class" && _jsx(ClassModal, { onClose: () => setModal(null), onDone: done })] }));
    }
    if (ov.loading && !ov.data)
        return _jsx(Spinner, {});
    if (ov.err)
        return _jsx(ErrorBox, { msg: ov.err, retry: ov.reload });
    const schools = ov.data?.schools ?? [];
    return (_jsxs(_Fragment, { children: [_jsxs(Btn, { onClick: () => setModal({ type: "school" }), children: [_jsx(Plus, { className: "h-4 w-4" }), t("add_school")] }), !schools.length ? _jsx(Empty, { text: t("nothing") }) : schools.map((sc) => (_jsxs(Card, { children: [_jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [_jsxs("div", { children: [_jsxs("div", { className: "mb-1 flex flex-wrap items-center gap-2", children: [_jsx("h3", { className: "text-base font-semibold text-[#0f2a5c]", children: sc.name }), _jsx(Chip, { tone: sc.is_active ? "green" : "slate", children: sc.is_active ? t("active") : t("inactive") })] }), _jsxs("p", { className: "text-xs text-slate-500", children: [sc.classes.length, " ", t("classes"), " \u00B7 ", sc.student_count, " ", t("students_n"), " \u00B7 ", sc.teacher_count, " ", t("teachers_n")] })] }), _jsx(Kebab, { items: [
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
    return (_jsxs(_Fragment, { children: [_jsx("button", { ref: btnRef, type: "button", "data-testid": "kebab", "aria-label": label ?? t("more_actions"), "aria-haspopup": "menu", onClick: openMenu, className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-300", children: _jsx(Dots, {}) }), pos && (_jsx("div", { "data-kebab-overlay": true, className: "fixed inset-0 z-[70]", onClick: (e) => { e.stopPropagation(); setPos(null); }, children: _jsx("div", { ref: menuRef, role: "menu", style: { left: pos.x, top: pos.y }, onClick: (e) => e.stopPropagation(), className: "fixed max-h-[70vh] w-56 overflow-y-auto rounded-2xl bg-white py-2 shadow-xl ring-1 ring-slate-200", children: vis.map((i, k) => {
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
    const box = (label, a, b) => (_jsxs(Card, { children: [_jsx("p", { className: "text-xs text-slate-500", children: label }), _jsxs("p", { className: "text-2xl font-bold text-[#0f2a5c]", children: [a, b !== undefined && _jsxs("span", { className: "text-sm font-normal text-slate-400", children: [" ", t("of_total"), " ", b] })] })] }));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsx(Btn, { variant: "ghost", busy: loading, onClick: reload, children: t("refresh") }), _jsx("span", { className: "text-xs text-slate-500", children: t("auto_refresh") })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", "data-testid": "monitor-stats", children: [box(`${t("online_now")} · ${t("students_n2")}`, d.online_now.students, d.totals.students), box(`${t("online_now")} · ${t("teachers_n2")}`, d.online_now.teachers, d.totals.teachers), box(`${t("active_24h")} · ${t("students_n2")}`, d.active_24h.students, d.totals.students), box(`${t("active_24h")} · ${t("teachers_n2")}`, d.active_24h.teachers, d.totals.teachers), box(t("logins_day"), d.logins.day), box(t("logins_week"), d.logins.week)] }), _jsxs(Card, { children: [_jsx("h3", { className: "mb-2 font-semibold text-[#0f2a5c]", children: t("who_online") }), !d.online.length ? _jsx("p", { className: "text-sm text-slate-500", children: t("nobody") }) : (_jsx("ul", { className: "divide-y divide-slate-100 text-sm", children: d.online.map((o, i) => (_jsxs("li", { className: "flex flex-wrap items-center justify-between gap-2 py-2", children: [_jsxs("span", { children: [_jsx("span", { className: "font-medium", children: o.name }), " ", _jsx(Chip, { tone: o.role === "student" ? "blue" : "green", children: t(o.role) }), " ", _jsx("span", { className: "text-xs text-slate-500", children: o.where })] }), _jsx("span", { className: "text-xs text-slate-500", children: fmtTs(o.last_seen_at) })] }, i))) }))] }), _jsxs(Card, { children: [_jsx("h3", { className: "mb-2 font-semibold text-[#0f2a5c]", children: t("recent_logins") }), !d.recent.length ? _jsx("p", { className: "text-sm text-slate-500", children: t("nothing") }) : (_jsx("div", { className: "overflow-x-auto", children: _jsx("table", { className: "w-full min-w-[520px] text-left text-sm", children: _jsx("tbody", { children: d.recent.map((r) => (_jsxs("tr", { className: "border-t border-slate-100", children: [_jsx("td", { className: "py-2 pr-3 font-medium", children: r.user_name }), _jsx("td", { className: "pr-3", children: _jsx(Chip, { tone: r.user_role === "student" ? "blue" : "green", children: t(r.user_role) }) }), _jsx("td", { className: "pr-3 text-xs text-slate-500", children: [r.school_name, r.class_label].filter(Boolean).join(" · ") }), _jsx("td", { className: "text-xs text-slate-500", children: fmtTs(r.created_at) })] }, r.id))) }) }) }))] })] }));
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
    return (_jsxs(_Fragment, { children: [_jsxs(Card, { children: [_jsxs("h3", { className: "flex items-center gap-2 font-semibold text-[#0f2a5c]", children: [_jsx(Database, { className: "h-5 w-5" }), t("backup_h")] }), _jsx("p", { className: "mt-1 text-sm text-slate-600", children: t("backup_p") }), _jsx("p", { className: "mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900", children: t("backup_warn") }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-2", children: [_jsxs(Btn, { busy: busy, onClick: backup, children: [_jsx(Download, { className: "h-4 w-4" }), t("backup_btn")] }), _jsxs(Btn, { variant: "ghost", busy: busy, onClick: backupFiles, children: [_jsx(Download, { className: "h-4 w-4" }), t("backup_files_btn")] })] }), fb && _jsx("p", { className: "mt-2 text-xs text-slate-500", children: fb }), _jsx("p", { className: "mt-2 text-xs text-slate-500", children: t("no_restore") })] }), _jsxs(Card, { className: "!ring-red-300", children: [_jsxs("h3", { className: "flex items-center gap-2 font-semibold text-red-700", children: [_jsx(Trash2, { className: "h-5 w-5" }), t("reset_h")] }), _jsx("p", { className: "mt-1 text-sm text-red-800", children: t("reset_p") }), _jsxs("form", { onSubmit: reset, className: "mt-3 space-y-3", children: [_jsx(Field, { label: t("admin_pw"), children: _jsx("input", { type: "password", autoComplete: "current-password", className: inp, value: f.password, onChange: (e) => setF({ ...f, password: e.target.value }), required: true }) }), _jsx(Field, { label: t("setup_key"), children: _jsx("input", { type: "password", autoComplete: "off", className: inp, value: f.setup_key, onChange: (e) => setF({ ...f, setup_key: e.target.value }), required: true }) }), _jsx(Field, { label: t("type_reset"), children: _jsx("input", { className: inp, autoCapitalize: "characters", autoComplete: "off", value: f.confirm, onChange: (e) => setF({ ...f, confirm: e.target.value }), placeholder: "RESET", required: true }) }), _jsx(Err, { msg: err }), _jsxs(Btn, { type: "submit", variant: "danger", busy: rb, disabled: f.confirm !== "RESET", children: [_jsx(Trash2, { className: "h-4 w-4" }), t("reset_btn")] })] })] })] }));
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
    return _jsx(_Fragment, { children: list.map((n) => (_jsxs(Card, { children: [_jsx("h3", { className: "font-semibold text-[#0f2a5c]", children: n.title }), _jsxs("p", { className: "text-xs text-slate-500", children: [n.author_name, " \u00B7 ", fmtTs(n.created_at)] }), _jsx(Txt, { className: "mt-2 text-sm", text: n.body })] }, n.id))) });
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
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 [&>*]:self-end", children: [_jsxs(Btn, { className: "mb-px", onClick: () => setForm(true), children: [_jsx(Plus, { className: "h-4 w-4" }), t("new_notice")] }), _jsx(ScopePicker, { value: scope, onChange: setScope })] }), loading && !data ? _jsx(Spinner, {}) : !list.length ? _jsx(Empty, { text: t("no_notices") }) : list.map((n) => (_jsxs(Card, { children: [_jsxs("div", { className: "mb-1 flex items-start justify-between gap-2", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(Chip, { tone: "slate", children: n.class_label }), _jsxs("span", { className: "text-xs text-slate-500", children: [n.author_name, " \u00B7 ", fmtTs(n.created_at)] })] }), n.can_delete && _jsx(Kebab, { items: [
                                    { label: t("delete"), del: { kind: "notice", id: n.id, label: n.title, onDone: reload }, hidden: false },
                                    { label: t("delete"), danger: true, Icon: Trash2, onClick: () => remove(n.id), hidden: me?.role === "admin" },
                                ] })] }), _jsx("h3", { className: "font-semibold text-[#0f2a5c]", children: n.title }), _jsx(Txt, { className: "mt-1 text-sm", text: n.body })] }, n.id))), form && _jsx(NoticeForm, { classes: classes, schools: schools, onClose: () => setForm(false), onSaved: () => { setForm(false); reload(); } })] }));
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
    return (_jsx(AuthShell, { title: t("app"), children: _jsx("div", { className: "space-y-3", children: items.map(([href, label, Icon]) => (_jsxs("a", { href: href, className: "flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-semibold text-[#0f2a5c] ring-1 ring-slate-200 hover:bg-blue-50", children: [_jsx(Icon, { className: "h-5 w-5" }), label] }, href))) }) }));
}
export default function App() {
    const [lang, setLangState] = useState(() => localStorage.getItem("sp_lang") || "hi");
    const setLang = (l) => { localStorage.setItem("sp_lang", l); setLangState(l); };
    const t = useCallback((k) => DICT[lang][k] ?? DICT.en[k] ?? k, [lang]);
    useEffect(() => {
        const h = () => location.reload();
        window.addEventListener("hashchange", h);
        return () => window.removeEventListener("hashchange", h);
    }, []);
    const p = (location.hash.replace(/^#/, "") || "/").replace(/\/+$/, "");
    const unconfigured = !CFG.API_URL || CFG.API_URL.includes("YOUR_PROJECT_REF");
    return (_jsxs(LangCtx.Provider, { value: { lang, setLang, t }, children: [_jsx(Toaster, {}), unconfigured ? _jsx(AuthShell, { title: "Setup needed", sub: "index.html", children: _jsx("p", { className: "text-sm text-slate-600", children: "Open index.html and fill API_URL and ANON_KEY in the APP_CONFIG block, then save." }) }) : p === "/student" ? _jsx(StudentApp, {}) : p === "/teacher" ? _jsx(StaffApp, { portal: "teacher" }) : p === "/admin" ? _jsx(StaffApp, { portal: "admin" }) : _jsx(Home, {})] }));
}
