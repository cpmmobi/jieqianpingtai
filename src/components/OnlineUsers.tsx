"use client";

import { useState, useEffect } from "react";

export default function OnlineUsers() {
  const [onlineCount, setOnlineCount] = useState<number | null>(null);

  useEffect(() => {
    // 获取当前北京时间的所在小时
    const getBeijingHour = () => {
      const d = new Date();
      const utc = d.getTime() + d.getTimezoneOffset() * 60000;
      const nd = new Date(utc + 3600000 * 8); // UTC+8
      return nd.getHours();
    };

    // 根据小时获取基础人数范围 (结合大陆网民作息时间，基数减半，波动减小)
    const getRangeByHour = (hour: number): [number, number] => {
      // 凌晨 2:00 - 6:00：夜深人静，人极少
      if (hour >= 2 && hour < 6) {
        return [8, 15];
      } 
      // 早晨 6:00 - 9:00：起床通勤，人数开始攀升
      else if (hour >= 6 && hour < 9) {
        return [18, 28];
      } 
      // 商务/工作时间 9:00 - 12:00：上午活跃期
      else if (hour >= 9 && hour < 12) {
        return [35, 45];
      }
      // 中午休息 12:00 - 14:00：午休时间，人数略有下降
      else if (hour >= 12 && hour < 14) {
        return [28, 38];
      }
      // 下午工作时间 14:00 - 18:00：下午活跃期
      else if (hour >= 14 && hour < 18) {
        return [40, 55];
      } 
      // 晚间休息 18:00 - 22:00：晚间高峰期（通常是网贷活跃时段）
      else if (hour >= 18 && hour < 22) {
        return [45, 60];
      }
      // 深夜 22:00 - 2:00：逐渐入睡，人数开始回落
      else {
        return [20, 35];
      }
    };

    const generateRandomInRange = (min: number, max: number) => {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    // 初始化人数 (尝试从本地存储恢复，以保证刷新页面时数据连贯)
    const initCount = () => {
      const hour = getBeijingHour();
      const [min, max] = getRangeByHour(hour);
      
      try {
        const storedData = localStorage.getItem('jieqian_online_users');
        if (storedData) {
          const { count, timestamp } = JSON.parse(storedData);
          const now = new Date().getTime();
          // 如果是10分钟以内的数据，并且在当前小时的合理范围内，则继续使用并在此基础上微调
          if (now - timestamp < 10 * 60 * 1000) {
            // 简单做一次平滑过渡，防止刷新导致完全不变，稍微波动一下
            const delta = Math.floor(Math.random() * 3) - 1;
            let recoveredCount = count + delta;
            if (recoveredCount < min) recoveredCount = min;
            if (recoveredCount > max) recoveredCount = max;
            return recoveredCount;
          }
        }
      } catch (e) {
        // ignore
      }
      
      return generateRandomInRange(min, max);
    };

    let currentCount = initCount();
    setOnlineCount(currentCount);
    
    // 存储当前人数
    const saveCount = (count: number) => {
      try {
        localStorage.setItem('jieqian_online_users', JSON.stringify({
          count,
          timestamp: new Date().getTime()
        }));
      } catch (e) {
        // ignore
      }
    };
    saveCount(currentCount);

    // 每 30 秒微调一次人数，模拟真实波动
    const interval = setInterval(() => {
      const currentHour = getBeijingHour();
      const [currentMin, currentMax] = getRangeByHour(currentHour);

      // 随机增减 -1 到 +1 人，降低波动幅度，显得更真实
      const delta = Math.floor(Math.random() * 3) - 1;
      let newCount = currentCount + delta;

      // 确保人数在合理范围内
      if (newCount < currentMin) newCount = currentMin;
      if (newCount > currentMax) newCount = currentMax;

      currentCount = newCount;
      setOnlineCount(currentCount);
      saveCount(currentCount);
    }, 30000); // 每30秒更新一次

    return () => clearInterval(interval);
  }, []);

  // 避免 hydration mismatch，服务端渲染时先返回空或占位符
  if (onlineCount === null) {
    return <span>当前在线人数：-- 人</span>;
  }

  return (
    <span className="flex items-center gap-1.5">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
      </span>
      当前在线人数：{onlineCount} 人
    </span>
  );
}
