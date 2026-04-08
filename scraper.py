import requests
from bs4 import BeautifulSoup
import json
import re
import time
import hashlib

def scrape_duxiaoman():
    categories = {
        "loan": "贷款平台",
        "credit": "信用卡问答",
        "bank": "银行卡问答",
        "repay": "还款问答",
        "other": "其他"
    }
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
    }
    
    all_results = []
    seen_urls = set()
    
    # Read existing data if available to merge or skip duplicates
    # For now we just replace since we want a fresh categorised dataset
    
    for type_key, cat_name in categories.items():
        url = f"https://finance.duxiaoman.com/loanqa/allQuestion?type={type_key}"
        print(f"\nFetching category: {cat_name} ({url})")
        
        try:
            response = requests.get(url, headers=headers)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            links = soup.find_all('a', href=True)
            q_links = []
            
            for link in links:
                href = link['href']
                text = link.get_text(strip=True)
                if '/loanqa/' in href and len(text) > 4 and '?' in text:
                    if not href.startswith('http'):
                        href = 'https://finance.duxiaoman.com' + href
                    if href not in seen_urls:
                        seen_urls.add(href)
                        q_links.append({"question": text, "url": href})
                        
            print(f"Found {len(q_links)} questions in {cat_name}. Scraping top 20...")
            
            for idx, q in enumerate(q_links[:20]):
                print(f"  [{idx+1}/20] {q['question']}")
                try:
                    r = requests.get(q['url'], headers=headers)
                    soup_q = BeautifulSoup(r.text, 'html.parser')
                    answer_text = ""
                    
                    # If still no answer, try extracting from Nuxt script data as a fallback for full text
                    match = re.search(r'window\.__NUXT__=\(function\(.*?\)\{.*?\}\((.*?)\)\);</script>', r.text)
                    if not answer_text and match:
                        args_str = match.group(1)
                        
                        # Use regex to find all strings in the arguments
                        # The answer is typically the longest string in the array that doesn't contain HTML tags
                        strings = re.findall(r'"((?:[^"\\]|\\.)*)"', args_str)
                        candidates = []
                        for s in strings:
                            # unescape basic sequences
                            s_unescaped = s.replace('\\n', '\n').replace('\\r', '').replace('\\"', '"').replace('\\/', '/')
                            if len(s_unescaped) > 20 and '<div' not in s_unescaped and '<span' not in s_unescaped and 'http' not in s_unescaped:
                                candidates.append(s_unescaped)
                                
                        if candidates:
                            # Sort by length descending, usually the longest text is the article body
                            candidates.sort(key=len, reverse=True)
                            answer_text = candidates[0]
                    
                    # Last fallback: meta description
                    if not answer_text or len(answer_text) < 30:
                        desc = soup_q.find('meta', attrs={'name': 'description'})
                        if desc:
                            answer_text = desc.get('content', '')
                            
                    # Clean up
                    answer_text = answer_text.strip()
                    # Remove trailing ellipsis if it exists (often from meta descriptions)
                    if answer_text.endswith('...') or answer_text.endswith('…'):
                        answer_text = answer_text.rstrip('.…')
                        
                    if answer_text:
                        # Generate a unique slug based on hash of URL
                        slug = hashlib.md5(q['url'].encode('utf-8')).hexdigest()[:8]
                        
                        all_results.append({
                            "id": slug,
                            "type": type_key,
                            "category": cat_name,
                            "question": q['question'],
                            "answer": answer_text,
                            "source_url": q['url']
                        })
                except Exception as e:
                    print(f"  Error on {q['url']}: {e}")
                
                time.sleep(0.3)
                
        except Exception as e:
            print(f"Error fetching category {cat_name}: {e}")

    # Save to data/knowledge.json
    with open('data/knowledge.json', 'w', encoding='utf-8') as f:
        json.dump(all_results, f, ensure_ascii=False, indent=2)
        
    print(f"\nSuccessfully saved {len(all_results)} items to data/knowledge.json")

if __name__ == "__main__":
    scrape_duxiaoman()
