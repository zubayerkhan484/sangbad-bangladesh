// ওয়েবসাইটের Google Doc তালিকা। নতুন ডক যোগ করতে এখানে এবং .github/workflows/update.yml ফাইলে একটি করে লাইন বাড়ান।
var DOCS=[
 {key:'new-1',group:'নতুন সংবাদ',id:'1_VaDoVrD3SSx7Z63HYB2w1-DFOR0Pm7H2Y7AXChC_sg'},
 {key:'new-2',group:'নতুন সংবাদ',id:'1Upq5eWnpGIsLt1KAvz-_xZq3rR3aKsM-AC6VZJh7Sjo'},
 {key:'new-3',group:'নতুন সংবাদ',id:'1dKCLSiuCwB5o5NPgTk616xKbCyBT9sVzuqnrTlLKVzE'},
 {key:'2024',group:'২০২৪ থেকে ২০২৬',id:'13OfTuEqD1I2oPwPQgsq31HUNpNY-81I4saRKf8ifBxg'},
 {key:'2000',group:'২০০০ থেকে ২০২৩',id:'1DaEPMw-xv-m160odWn4WFnHqXrYBZEF-xnDOTQBjVfQ'},
 {key:'1900',group:'১৯৪৫ থেকে ১৯৯৯',id:'1ASEbGkLZbOn_QydYePQtbOCmaIiSfGodJYKTLZNDzOE'},
 {key:'islam',group:'ইসলাম ও ধর্ম',id:'1ycSIwZ6DlsKaP4aQ2RB1GM1TRBH3YSkFO1AvGGeLo8s'}
];

// তিন দাগের মেনুর গ্রুপ ও ক্যাটাগরি। ডকের "বিভাগ:" লাইনের নামের সঙ্গে হুবহু মিলতে হবে।
// এখানে নেই এমন বিভাগ নিজে থেকেই "অন্যান্য" গ্রুপে যায়।
var GROUPS=[
 {name:'ব্লগ',cats:['ব্লগ']},
 {name:'ইসলাম ও ধর্ম',cats:['ইসলাম','ধর্ম ও ইতিহাস']},
 {name:'দেশ ও রাজনীতি',cats:['রাজনীতি','আইন ও অপরাধ','পাহাড়']},
 {name:'অর্থনীতি ও বিশ্ব',cats:['অর্থনীতি','আন্তর্জাতিক']},
 {name:'ইতিহাস',cats:['মুক্তিযুদ্ধ','জুলাই ২০২৪']},
 {name:'দুর্যোগ ও দুর্ঘটনা',cats:['দুর্যোগ','দুর্ঘটনা']},
 {name:'জীবনযাপন',cats:['স্বাস্থ্য','পরামর্শ']},
 {name:'শিক্ষা ও প্রযুক্তি',cats:['শিক্ষা','এআই']},
 {name:'খেলা ও সংস্কৃতি',cats:['খেলাধুলা','সংস্কৃতি']}
];
