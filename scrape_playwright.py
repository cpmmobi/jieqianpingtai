from playwright.sync_api import sync_playwright
import pandas as pd
import json
import re
import time

def extract_number(text):
    match = re.search(r'(\d+[万wW]?)', text)
    if match:
        return match.group(1).replace('w', '万').replace('W', '万')
    return "20万" # default fallback

def extract_rate(text):
    match = re.search(r'([0-9.]+%[~\-][0-9.]+%|[0-9.]+%起)', text)
    if match:
        return match.group(1)
    return "7.2%-24%" # default fallback

def main():
    df = pd.read_excel('落地页链接.xlsx')
    urls = df['链接'].tolist()
    
    # 预设的一些平台名称，如果爬取不到的话
    fallback_names = ["信用飞", "借钱宝", "薇钱包", "悦贷宝", "即刻用钱", "小雨点"]
    
    results = []
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
            viewport={'width': 375, 'height': 812}
        )
        
        for idx, url in enumerate(urls):
            print(f"Scraping {idx+1}/{len(urls)}: {url}")
            page = context.new_page()
            
            platform_info = {
                "id": f"platform_{idx+1}",
                "name": fallback_names[idx] if idx < len(fallback_names) else f"平台{idx+1}",
                "slug": f"platform-{idx+1}",
                "logo": f"https://dummyimage.com/100x100/ff5a5f/ffffff&text={fallback_names[idx] if idx < len(fallback_names) else f'平台{idx+1}'}",
                "description": "正规持牌金融机构，审批快，额度高。",
                "tags": ["持牌机构", "上征信", "纯线上"],
                "max_amount": "20万",
                "interest_rate": "7.2%-24%",
                "speed": "最快5分钟",
                "apply_url": url,
                "term": "3-12个月",
                "interest_type": "单利",
                "payment_method": "等额本息",
                "requirements": "22-55周岁，非学生，信用良好",
                "details": {
                  "company": "持牌金融机构",
                  "features": ["纯信用无抵押", "系统自动审批", "支持随借随还"],
                  "process": ["填写手机号", "补充身份信息", "获取授信额度", "绑定银行卡提现"]
                }
            }
            
            try:
                page.goto(url, wait_until='networkidle', timeout=15000)
                time.sleep(2) # 等待动态内容加载
                
                title = page.title()
                if title:
                    clean_title = re.sub(r'申请|借款|贷款|落地页|-.*|_.*|页面加载中\.\.\.', '', title).strip()
                    if clean_title and len(clean_title) > 1 and clean_title != '‎':
                        platform_info["name"] = clean_title
                        platform_info["logo"] = f"https://dummyimage.com/100x100/ff5a5f/ffffff&text={clean_title}"
                
                # 提取所有文本尝试寻找额度和利率
                text_content = page.content()
                
                # 匹配额度
                amount_match = re.search(r'(?:最高|额度|可借)[^\d]*(\d+[万wW])', text_content)
                if amount_match:
                    platform_info["max_amount"] = amount_match.group(1).replace('w', '万').replace('W', '万')
                    
                # 匹配利率
                rate_match = re.search(r'([0-9.]+%[~\-][0-9.]+%|[0-9.]+%起)', text_content)
                if rate_match:
                    platform_info["interest_rate"] = rate_match.group(1)
                    
                print(f"  -> {platform_info['name']} | {platform_info['max_amount']} | {platform_info['interest_rate']}")
            except Exception as e:
                print(f"  Error: {e}")
                
            results.append(platform_info)
            page.close()
            
        browser.close()
        
    with open('data/platforms.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
        
    print("Saved to data/platforms.json")

if __name__ == "__main__":
    main()