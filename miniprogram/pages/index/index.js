Page({
  data: {
    foodList: [
      { name: '🍎 苹果', date: '剩余 3 天', urgent: false },
      { name: '🥦 西蓝花', date: '剩余 5 天', urgent: false }
    ]
  },

  addFood() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      success: (res) => {
        wx.showLoading({ title: 'AI 正在识字...' });
        setTimeout(() => {
          wx.hideLoading();
          const newList = this.data.foodList;
          const mockItems = [
            { name: '🥩 澳洲和牛', date: '保质期 2 天', urgent: true },
            { name: '🥛 鲜牛奶', date: '保质期 7 天', urgent: false },
            { name: '🍳 散养土鸡蛋', date: '保质期 15 天', urgent: false }
          ];
          this.setData({
            foodList: [...newList, ...mockItems]
          });
          wx.showToast({ title: '识字成功！', icon: 'success' });
        }, 1500);
      }
    })
  },

  // 纯 JS 环境下，这里写 (e) 绝对不会报错
  eatFood(e) {
    const index = e.currentTarget.dataset.index;
    const list = this.data.foodList;
    list.splice(index, 1);
    this.setData({
      foodList: list
    });
    wx.showToast({
      title: '食材已被消灭！',
      icon: 'none'
    });
  }
})