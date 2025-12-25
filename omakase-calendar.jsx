import React, { useState, useEffect } from 'react';
import { Calendar, Compass, Coffee, Zap, Sparkles, Share2, ChevronRight } from 'lucide-react';

// ダミーデータ
const fortuneMessages = [
  '今日は『風』の予感。新しい便りが届くかも。',
  '今日は『水』の流れ。心のままに進んでみて。',
  '今日は『光』の日。温かな出会いがありそう。',
  '今日は『土』の恵み。自然と触れ合う日に。'
];

const proposals = {
  discovery: [
    {
      title: '南の古民家カフェでハーブティーを',
      detail: '駅から徒歩10分、築100年の古民家を改装したカフェで、地元産のハーブティーと手作りケーキをゆっくり味わってみませんか。窓から見える庭の風景が心を和ませてくれます。',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop'
    },
    {
      title: '朝市で地元の農家さんとおしゃべり',
      detail: '毎週土曜朝7時から開かれる朝市。新鮮な野菜を選びながら、農家さんとの会話を楽しめます。今の季節は甘い春キャベツと筍が絶品です。',
      image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop'
    }
  ],
  healing: [
    {
      title: '公園のベンチで、本を一冊',
      detail: '桜並木のある公園で、お気に入りの本を持って静かな時間を。春の風と鳥のさえずりが、最高の BGM になってくれます。',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop'
    },
    {
      title: '寺社の境内で写経体験',
      detail: '心を無にして、一文字ずつ丁寧に書く写経。静寂の中で自分と向き合う、贅沢な午後のひとときを過ごせます。',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&h=600&fit=crop'
    }
  ],
  quest: [
    {
      title: '隣町の路地裏を散策',
      detail: 'いつもと違う道を歩いてみませんか。知らなかった小さな書店や、レトロな喫茶店との出会いが待っているかもしれません。',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop'
    },
    {
      title: '初めての陶芸教室に挑戦',
      detail: '手を動かして土に触れる喜び。不器用でも大丈夫。自分だけの器を作る体験は、新しい発見に満ちています。',
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop'
    }
  ]
};

const App = () => {
  const [screen, setScreen] = useState('landing'); // landing, selection, result, loading
  const [selectedOption, setSelectedOption] = useState(null);
  const [currentProposal, setCurrentProposal] = useState(null);
  const [toast, setToast] = useState(null);
  const [fortuneMessage] = useState(fortuneMessages[Math.floor(Math.random() * fortuneMessages.length)]);

  const today = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  const handleSelection = (option) => {
    setSelectedOption(option);
    setScreen('loading');
    
    setTimeout(() => {
      const proposalList = proposals[option];
      const randomProposal = proposalList[Math.floor(Math.random() * proposalList.length)];
      setCurrentProposal(randomProposal);
      setScreen('result');
    }, 3000);
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Landing Screen
  if (screen === 'landing') {
    return (
      <div 
        className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 flex items-center justify-center p-6 cursor-pointer"
        onClick={() => setScreen('selection')}
      >
        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&h=600&fit=crop" 
              alt="今日の運勢"
              className="w-full h-80 object-cover rounded-3xl shadow-2xl opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl"></div>
          </div>
          
          <div className="space-y-6 px-4">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <p className="text-2xl font-medium text-amber-900">{today}</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-amber-600" />
              <p className="text-3xl leading-relaxed text-gray-800 font-medium">
                {fortuneMessage}
              </p>
            </div>
            
            <p className="text-xl text-gray-600 animate-pulse flex items-center justify-center gap-2">
              画面をタップして続ける
              <ChevronRight className="w-6 h-6" />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Selection Screen
  if (screen === 'selection') {
    const options = [
      {
        id: 'discovery',
        icon: Compass,
        title: '巡り合わせ',
        subtitle: '発見',
        description: '地域の新しい話題を探しに行く',
        gradient: 'from-yellow-100 to-orange-100',
        iconColor: 'text-orange-600',
        borderColor: 'border-orange-200'
      },
      {
        id: 'healing',
        icon: Coffee,
        title: '余白と癒し',
        subtitle: '内省',
        description: '静かな場所で心を整える',
        gradient: 'from-green-100 to-emerald-100',
        iconColor: 'text-emerald-600',
        borderColor: 'border-emerald-200'
      },
      {
        id: 'quest',
        icon: Zap,
        title: 'クエスト',
        subtitle: '冒険',
        description: '予想外のワクワクを楽しむ',
        gradient: 'from-blue-100 to-purple-100',
        iconColor: 'text-purple-600',
        borderColor: 'border-purple-200'
      }
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-6">
        <div className="max-w-3xl mx-auto pt-12 space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-800">今日はどんな一日に？</h1>
            <p className="text-2xl text-gray-600">3つの道しるべから選んでください</p>
          </div>
          
          <div className="space-y-6">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelection(option.id)}
                className={`w-full bg-gradient-to-r ${option.gradient} border-4 ${option.borderColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95`}
              >
                <div className="flex items-center gap-6">
                  <div className={`${option.iconColor} bg-white/80 p-6 rounded-2xl`}>
                    <option.icon className="w-16 h-16" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-baseline gap-3 mb-2">
                      <h2 className="text-3xl font-bold text-gray-800">{option.title}</h2>
                      <span className="text-xl text-gray-600">({option.subtitle})</span>
                    </div>
                    <p className="text-2xl text-gray-700">{option.description}</p>
                  </div>
                  <ChevronRight className="w-10 h-10 text-gray-400" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (screen === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-6">
        <div className="text-center space-y-8">
          <div className="relative">
            <Sparkles className="w-24 h-24 mx-auto text-purple-600 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-purple-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-3xl font-medium text-gray-800">星を読んでいます...</p>
            <p className="text-2xl text-gray-600">あなたにぴったりの提案を探しています</p>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (screen === 'result' && currentProposal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 p-6">
        <div className="max-w-4xl mx-auto pt-8 space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            <img 
              src={currentProposal.image}
              alt={currentProposal.title}
              className="w-full h-96 object-cover"
            />
            
            <div className="p-10 space-y-8">
              <div className="text-center space-y-4">
                <div className="inline-block bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-2 rounded-full">
                  <p className="text-xl text-amber-800 font-medium">あなたへの提案</p>
                </div>
                <h2 className="text-4xl font-bold text-gray-800 leading-relaxed">
                  {currentProposal.title}
                </h2>
              </div>
              
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-2xl border-2 border-amber-200">
                <p className="text-2xl leading-relaxed text-gray-700">
                  {currentProposal.detail}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <button
                  onClick={() => showToast('カレンダーに登録しました ✓')}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-6 rounded-2xl text-2xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                >
                  <Calendar className="w-8 h-8" />
                  カレンダーに登録
                </button>
                
                <button
                  onClick={() => showToast('招待状を作成しました ✓')}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-6 rounded-2xl text-2xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                >
                  <Share2 className="w-8 h-8" />
                  誰かを誘う
                </button>
              </div>
              
              <button
                onClick={() => {
                  setScreen('selection');
                  setCurrentProposal(null);
                }}
                className="w-full border-4 border-gray-300 bg-white text-gray-700 px-8 py-6 rounded-2xl text-2xl font-medium hover:bg-gray-50 transition-all duration-300"
              >
                別の提案を見る
              </button>
            </div>
          </div>
        </div>
        
        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-8 py-6 rounded-2xl shadow-2xl text-2xl font-medium animate-bounce">
            {toast}
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default App;