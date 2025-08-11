export class AlarmService {
  private checkInterval: NodeJS.Timeout | null = null;
  private lastCheckedMinute = -1;

  // Create audio context for alarm sound
  private createAlarmSound() {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create a more attention-grabbing alarm sound
      const playTone = (frequency: number, duration: number, delay: number = 0) => {
        return new Promise<void>((resolve) => {
          setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'square'; // More attention-grabbing than sine
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);

            gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration);

            setTimeout(resolve, duration * 1000);
          }, delay);
        });
      };

      // Play ascending tone sequence
      return Promise.all([
        playTone(800, 0.2, 0),
        playTone(1000, 0.2, 200),
        playTone(1200, 0.3, 400)
      ]);
    } catch (error) {
      console.warn('Could not create alarm sound:', error);
      return Promise.resolve();
    }
  }

  // Play alarm sound multiple times
  private async playAlarmSound() {
    for (let i = 0; i < 3; i++) {
      await this.createAlarmSound();
      if (i < 2) {
        await new Promise(resolve => setTimeout(resolve, 800));
      }
    }
  }

  // Show notification popup
  private showAlarmNotification(task: { title: string; description: string; alarmTime: string }) {
    const alarmTime = new Date(task.alarmTime).toLocaleTimeString();
    
    // Create custom notification overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
      animation: fadeIn 0.5s ease-out;
    `;

    const notification = document.createElement('div');
    notification.style.cssText = `
      background: linear-gradient(135deg, #fbbf24, #f59e0b);
      border-radius: 20px;
      padding: 40px;
      max-width: 600px;
      width: 90%;
      text-align: center;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
      animation: slideInBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      border: 4px solid #fff;
      position: relative;
      overflow: hidden;
    `;

    // Add pulsing background effect
    const pulseEffect = document.createElement('div');
    pulseEffect.style.cssText = `
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
      animation: pulse 2s ease-in-out infinite;
      pointer-events: none;
    `;

    notification.appendChild(pulseEffect);

    const content = document.createElement('div');
    content.style.position = 'relative';
    content.style.zIndex = '1';
    
    content.innerHTML = `
      <div style="font-size: 64px; margin-bottom: 20px; animation: bounce 1s ease-in-out infinite;">⏰</div>
      <h2 style="color: #fff; margin-bottom: 20px; font-size: 32px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
        🔔 ALARM NOTIFICATION 🔔
      </h2>
      <h3 style="color: #fff; margin-bottom: 16px; font-size: 24px; font-weight: bold; text-shadow: 1px 1px 2px rgba(0,0,0,0.3);">
        "${task.title}"
      </h3>
      <p style="color: #fef3c7; margin-bottom: 12px; font-size: 18px;">
        ${task.description}
      </p>
      <p style="color: #fff; margin-bottom: 30px; font-size: 16px; font-weight: bold; background: rgba(0,0,0,0.2); padding: 8px 16px; border-radius: 20px; display: inline-block;">
        ⏱️ Scheduled for: ${alarmTime}
      </p>
      <button id="dismissAlarm" style="
        background: #fff;
        color: #f59e0b;
        border: none;
        padding: 16px 32px;
        border-radius: 50px;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: buttonPulse 1.5s ease-in-out infinite;
      ">
        ✅ DISMISS ALARM
      </button>
    `;

    notification.appendChild(content);

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideInBounce {
        0% { transform: translateY(-100px) scale(0.5); opacity: 0; }
        50% { transform: translateY(20px) scale(1.1); opacity: 0.8; }
        100% { transform: translateY(0) scale(1); opacity: 1; }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.3; }
        50% { transform: scale(1.1) rotate(180deg); opacity: 0.6; }
      }
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      @keyframes buttonPulse {
        0%, 100% { transform: scale(1); box-shadow: 0 4px 12px rgba(0,0,0,0.2); }
        50% { transform: scale(1.05); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }
      }
      @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
      }
    `;
    document.head.appendChild(style);

    overlay.appendChild(notification);
    document.body.appendChild(overlay);

    // Handle dismiss button
    const dismissBtn = document.getElementById('dismissAlarm');
    if (dismissBtn) {
      dismissBtn.onmouseover = () => {
        dismissBtn.style.background = '#f59e0b';
        dismissBtn.style.color = '#fff';
        dismissBtn.style.transform = 'scale(1.1)';
      };
      dismissBtn.onmouseout = () => {
        dismissBtn.style.background = '#fff';
        dismissBtn.style.color = '#f59e0b';
        dismissBtn.style.transform = 'scale(1)';
      };
      dismissBtn.onclick = () => {
        overlay.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
          if (document.body.contains(overlay)) {
            document.body.removeChild(overlay);
          }
          if (document.head.contains(style)) {
            document.head.removeChild(style);
          }
        }, 500);
      };
    }

    // Auto-dismiss after 1 minute
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        dismissBtn?.click();
      }
    }, 60000);
  }

  // Check for alarms
  private async checkAlarms(getTasksCallback: () => Promise<any[]>) {
    const now = new Date();
    const currentMinute = now.getHours() * 60 + now.getMinutes();

    // Only check once per minute to avoid multiple triggers
    if (currentMinute === this.lastCheckedMinute) {
      return;
    }
    this.lastCheckedMinute = currentMinute;

    try {
      const tasks = await getTasksCallback();
      
      for (const task of tasks) {
        if (task.alarmTime && task.status !== 'done') {
          const alarmDate = new Date(task.alarmTime);
          const alarmMinute = alarmDate.getHours() * 60 + alarmDate.getMinutes();
          
          // Check if alarm time matches current time (within same minute)
          if (
            alarmDate.getDate() === now.getDate() &&
            alarmDate.getMonth() === now.getMonth() &&
            alarmDate.getFullYear() === now.getFullYear() &&
            alarmMinute === currentMinute
          ) {
            console.log('🔔 Alarm triggered for task:', task.title);
            
            // Play sound and show notification
            this.playAlarmSound();
            this.showAlarmNotification(task);
          }
        }
      }
    } catch (error) {
      console.error('Error checking alarms:', error);
    }
  }

  // Start alarm monitoring
  startMonitoring(getTasksCallback: () => Promise<any[]>) {
    console.log('🔔 Alarm monitoring started');
    
    // Check every 15 seconds for more responsive alarms
    this.checkInterval = setInterval(() => {
      this.checkAlarms(getTasksCallback);
    }, 15000);

    // Initial check
    this.checkAlarms(getTasksCallback);
  }

  // Stop alarm monitoring
  stopMonitoring() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
      console.log('🔔 Alarm monitoring stopped');
    }
  }

  // Request notification permission (for future browser notifications)
  async requestNotificationPermission() {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return false;
  }
}

export const alarmService = new AlarmService();
