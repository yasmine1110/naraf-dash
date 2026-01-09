// VisitorMessagesContent.jsx
import React from 'react';

const MessagesContent = () => {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark">
      {/* Header Section */}
      <header className="px-6 py-5 shrink-0">
        {/* Breadcrumbs */}
        
        
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">
               Messages
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Manage inquiries and viewing requests from potential buyers.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors">
              <span className="material-symbols-outlined text-[20px]">archive</span>
              Archives
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-sm hover:bg-blue-600 text-sm font-medium transition-colors">
              <span className="material-symbols-outlined text-[20px]">add</span>
              Compose New
            </button>
          </div>
        </div>
      </header>

      {/* Messages Container (Split View) */}
      <div className="flex-1 px-6 pb-6 min-h-0">
        <div className="h-full bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex overflow-hidden">
          
          {/* Left Pane: Message List */}
          <div className="w-1/3 min-w-[320px] max-w-[400px] border-r border-slate-200 dark:border-slate-700 flex flex-col bg-white dark:bg-slate-800">
            
            {/* Search & Tabs */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 z-10">
              {/* Search Bar */}
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">search</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-slate-100 dark:bg-slate-700/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-primary/50" 
                  placeholder="Search by name or property..." 
                  type="text"
                />
              </div>
              
              {/* Tabs */}
              <div className="flex gap-6 overflow-x-auto">
                <button className="pb-2 border-b-2 border-primary text-primary text-sm font-semibold whitespace-nowrap">
                  All Messages
                </button>
                <button className="pb-2 border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 text-sm font-medium whitespace-nowrap transition-colors">
                  Unread <span className="ml-1 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full">2</span>
                </button>
                <button className="pb-2 border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 text-sm font-medium whitespace-nowrap transition-colors">
                  Flagged
                </button>
              </div>
            </div>
            
            {/* Scrollable List */}
            <div className="flex-1 overflow-y-auto custom-scroll">
              
              {/* Item 1 (Active) */}
              <div className="p-4 border-l-4 border-primary bg-primary/5 dark:bg-primary/10 cursor-pointer transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">John Anderson</h4>
                    <span className="size-2 rounded-full bg-primary"></span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">10:42 AM</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                  Re: Inquiry about Sunset Villa
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Hi Alex, thanks for the details. Is it possible to schedule a viewing for this Saturday around 2 PM?
                </p>
              </div>
              
              {/* Item 2 */}
              <div className="p-4 border-l-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Sarah Jenkins</h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Yesterday</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                  Offer for 123 Main St
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  We would like to proceed with an offer on the downtown apartment. Please see attached...
                </p>
              </div>
              
              {/* Item 3 */}
              <div className="p-4 border-l-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Michael Chen</h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Oct 24</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                  Question regarding HOA fees
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Could you clarify what is included in the monthly HOA fees for the Riverside property?
                </p>
              </div>
              
              {/* Item 4 */}
              <div className="p-4 border-l-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Emily Davis</h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Oct 22</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                  New Listing Alert Match
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  I saw the new listing you posted. Does it have a backyard suitable for pets?
                </p>
              </div>
              
              {/* Item 5 */}
              <div className="p-4 border-l-4 border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Robert Wilson</h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Oct 20</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                  Viewing Cancellation
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Apologies, but I need to reschedule our meeting for next week.
                </p>
              </div>
              
            </div>
          </div>
          
          {/* Right Pane: Message Detail */}
          <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 min-w-0">
            
            {/* Detail Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-white dark:bg-slate-800 shrink-0">
              <div className="flex items-center gap-4">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-sm border border-slate-100 dark:border-slate-600"
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxigXN8yakysYAh_SLQaEaCsVrLewsVujNYdBFRJ-QNtLYspE2uP-WZw0xTWV1mf8DEAbWL_V0w8i39HY3C0BRjA2m7ks9pRYriRD4lBtS9FVIQLVCVY4_HWxATghLjko_iiSTJ7JFPCNRF-hjSoESWm9_9oKdmqePFc5xv2OqJqbXWGyqZQgJHoP_feOi1DmnN17srdkf248kz6hepk-ewEdYpae-uI2vnXa_wQb5R0QJ3yjDNip0_nLJdqc2wpzlr8K0PEmiI6M")'}}
                ></div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">John Anderson</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <a className="hover:text-primary transition-colors" href="mailto:john.a@example.com">
                      john.a@example.com
                    </a>
                    <span className="size-1 rounded-full bg-slate-300"></span>
                    <span className="hover:text-primary transition-colors cursor-pointer">
                      +1 (555) 123-4567
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Mark as Unread">
                  <span className="material-symbols-outlined">mail</span>
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Delete">
                  <span className="material-symbols-outlined">delete</span>
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="More Options">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
            
            {/* Property Context Bar */}
            <div className="px-6 py-3 bg-slate-50 dark:bg-slate-700/30 border-b border-slate-200 dark:border-slate-700 flex items-center gap-4 shrink-0">
              <div 
                className="w-16 h-12 rounded bg-cover bg-center shrink-0"
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqzXTH0q7dbqRyEh2yHXNt4Gw2UOSV2NrMK1nmcJugfoNPy2ZV-oZ2yxKYLo_PlkDZwjny9tNmxZU3IImmMU9SM7E8Qk5BKvPPwXlP37AmW0j96YTeoOX31zPk9xmMZR_T8Jv0vIt4-eoQyzrh3kRHNoym1WsJ16B_qu_l7dX1TWzI1RgR5ztxmTz9hA6KIsgoYgHhyIpQLJMwObpuVFncyagYr4_NGCOXNSMbA9iQCoeGvHMYgjNenkryz_Dm_CmGP0GJQVZOnxo")'}}
              ></div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Inquiry For</span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Ref: #MLS-8821</span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  Sunset Villa - 4521 Ocean Drive, Beverly Hills
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  $2,450,000 • 4 Bed • 3.5 Bath
                </p>
              </div>
              <button className="ml-auto text-sm text-primary font-medium hover:underline whitespace-nowrap">
                View Listing
              </button>
            </div>
            
            {/* Conversation History */}
            <div className="flex-1 p-6 overflow-y-auto custom-scroll bg-white dark:bg-slate-800 flex flex-col gap-6">
              
              {/* Date Divider */}
              <div className="flex justify-center">
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs font-medium text-slate-500 dark:text-slate-400">
                  Today, Oct 26
                </span>
              </div>
              
              {/* Message: Visitor */}
              <div className="flex gap-4">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0 self-end mb-1"
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1_7BEmiulnb52XI_KBkNaRY229RuXAjp7hZYUy-yAVdj6l2dcY42ARgMMsuCC3gfL0-wpY_R1wlG87T6XhnsRe58q1D5fTjM9jdPRInJOVU_1u0y4EqydI0wJJ8NS1JU__RBS9rXrgVGrLv61QqkgOZdMdV1rjf74V5ncgMYrvgC7NqGh_6VsPdEMWiG4kOVBoBFYhzWu6KU3yaWuJe4ogD_pZbUPgdT-qYGE1Ttiz9QnU0hbXzvRexcu4XyQBrpd4PNzdcTJQ4Q")'}}
                ></div>
                <div className="flex flex-col gap-1 max-w-[80%]">
                  <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl rounded-bl-none px-5 py-3 text-slate-800 dark:text-slate-100 text-sm leading-relaxed">
                    <p>Hi Alex, I saw the listing for the Sunset Villa and I'm really interested. The location looks perfect for my family.</p>
                  </div>
                  <span className="text-xs text-slate-400 ml-1">9:30 AM</span>
                </div>
              </div>
              
              {/* Message: Agent (Me) */}
              <div className="flex gap-4 flex-row-reverse">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0 self-end mb-1"
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBywhcF753bc2jduEIQoCVpobeaGzIYDD7YQ2yNXI5e_ZO37HwxkACmwVW_apGRGyg_tUHbpmvx_ZchafXsS2TU9-4Bte-h3xKGqsQMgXqiGJ6_ZZaCEsm3sx5wUSvuK-rYG27KRJlbYJFS4jW5GQ2tddAMkZNGnLHPEQvBmpQPpTKZSnNZIHrx1nBOI1KS2JnzXc_8Kg5OZxxNqN6cpa8NXRkcx3k93fWvhZYNV7opeFCa3zWP7NF-ZbmWwxpRJoej6mAamH1UgWo")'}}
                ></div>
                <div className="flex flex-col gap-1 items-end max-w-[80%]">
                  <div className="bg-primary/10 dark:bg-primary/20 rounded-2xl rounded-br-none px-5 py-3 text-slate-800 dark:text-slate-100 text-sm leading-relaxed">
                    <p>Hello John! Thanks for reaching out. It really is a stunning property, especially the ocean view from the master bedroom. Would you like to schedule a private tour?</p>
                  </div>
                  <span className="text-xs text-slate-400 mr-1">10:15 AM • Read</span>
                </div>
              </div>
              
              {/* Message: Visitor */}
              <div className="flex gap-4">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0 self-end mb-1"
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAvkpt3LK-MVzJEQGtoeLMAEOtWdmYRVD3SW_-l6C8i67x2dbUQKHOHI7Iw7zlSFOh2HO6GSXVcjylM1JPEIp6M2Vt_yyTpMhBZx5V_loIbCikJvw0fDbwKzK0nPwlBnQSr8bYXA2nuJrDjvCkZSR7Z5qNmbp_ifR8HvhstyDhRaa2JnDP5GJfI9JDAZRXMKxXj-K3hX6HTSAtSVd5kAJqbXJtimvpf7tPQEZ55juFaVD-kgZ-AzKDeplY0-wwoXwhQB2s1ZR-Zf88")'}}
                ></div>
                <div className="flex flex-col gap-1 max-w-[80%]">
                  <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl rounded-bl-none px-5 py-3 text-slate-800 dark:text-slate-100 text-sm leading-relaxed">
                    <p>Yes, absolutely. Is it possible to schedule a viewing for this Saturday around 2 PM? Also, does the property have a dedicated parking space for guests?</p>
                  </div>
                  <span className="text-xs text-slate-400 ml-1">10:42 AM</span>
                </div>
              </div>
              
            </div>
            
            {/* Reply Area */}
            <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 shrink-0">
              <div className="flex flex-col gap-3">
                
                {/* Toolbar */}
                <div className="flex gap-1">
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">format_bold</span>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">format_italic</span>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">link</span>
                  </button>
                  <div className="w-px h-6 bg-slate-200 dark:bg-slate-600 mx-1 self-center"></div>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[20px]">attach_file</span>
                    <span className="text-xs">Attach</span>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-1 ml-auto">
                    <span className="material-symbols-outlined text-[20px]">history</span>
                    <span className="text-xs">Templates</span>
                  </button>
                </div>
                
                {/* Text Input */}
                <textarea 
                  className="w-full h-24 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400" 
                  placeholder="Type your reply here..."
                ></textarea>
                
                {/* Action Buttons */}
                <div className="flex justify-between items-center">
                  <p className="text-xs text-slate-400">
                    Press Enter to send, Shift + Enter for new line
                  </p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      Draft
                    </button>
                    <button className="px-6 py-2 bg-primary hover:bg-blue-600 text-white text-sm font-medium rounded-lg shadow-sm transition-colors flex items-center gap-2">
                      <span>Send Reply</span>
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </div>
                </div>
                
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesContent;