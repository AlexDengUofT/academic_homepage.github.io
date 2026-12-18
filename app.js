const grants = [
 ['2027.01 – 2029.12',['NSFC Young Scientists Fund (C)','国家自然科学基金青年科学基金项目（C类）'],['Travel utility and the balance of supply and demand when high-speed maglev enters a transport corridor','高速磁浮接入交通走廊的出行效用重构与供需适配方法'],['National Natural Science Foundation of China · No. 52602551','国家自然科学基金委员会 · 52602551']],
 ['2025.12 – 2027.11',['Shanghai Pujiang Project (Category A)','上海市白玉兰人才计划浦江项目（A类）'],['Assessing and managing flexibility in car travel using multiple sources of spatial and temporal data','融合多源时空数据的小汽车出行可调节性与调节方法研究'],['Shanghai Municipal Science and Technology Commission · No. 25PJA142','上海市科学技术委员会 · 25PJA142']],
 ['2026.05 – 2029.05',['Shanghai Magnolia Talent Program · Young Talent Project','上海市白玉兰人才计划青年项目'],null,['Shanghai Municipal Science and Technology Commission','上海市科学技术委员会']],
 [['Completed','已结题'],['Planning and engineering strategy for the State Key Laboratory of High-Speed Maglev Transportation Technology','高速磁浮运载技术全国重点实验室建设规划与工程化推进策略'],null,['CRRC Qingdao Sifang · Core team member','中车青岛四方机车车辆股份有限公司 · 主要参与']],
 ['2024.09 – 2025.06',['The future of high-speed ground transportation','面向未来的地面高速交通发展研究'],null,['China International Engineering Consulting Corporation · Team member','中国国际工程咨询有限公司 · 参与']],
 ['2021.07 – 2022.11',['Integrated transport planning and the 14th Five-Year Action Plan for Jiading New Town, Shanghai','上海嘉定新城综合交通规划和“十四五”行动方案'],null,['Jiading District Transportation Commission · Team member','上海市嘉定区交通委员会 · 参与']],
 ['2020.09 – 2020.12',['Transport network planning for urban agglomerations','城市群交通布局思路研究'],null,['Ministry of Transport of China · Team member','中华人民共和国交通运输部 · 参与']]
];
const awards = [
 ['2026.05',['Selected for the Shanghai High-Level Overseas Talent Program','入选上海市海外高层次人才计划'],['Young Talent Project, Shanghai Magnolia Talent Program','上海市白玉兰人才计划青年项目']],
 ['2024.12',['National Outstanding Doctoral Dissertation in Transportation Engineering, 6th edition','第六届交通运输工程全国优秀博士学位论文'],['Dissertation on how individual travel behavior shapes the flexibility of car trips','学位论文《基于个体行为特征的小汽车出行可调节性及调节方法研究》']],
 ['2023.12',['Bronze Award, China International College Students’ Innovation Competition','中国国际大学生创新大赛铜奖'],['Vehicle–infrastructure cooperation for road safety · Second of ten team members','路安——基于车路协同的交通安全领航者 · 排名 2/10']],
 ['2023.10',['Outstanding Doctoral Student Scholarship, Tongji University','同济大学优秀博士生奖学金']],
 ['2019.06',['Outstanding Paper Award, World Transport Convention','世界交通运输大会优秀论文']],
 ['2015.11',['National Scholarship','国家奖学金']]
];
const papers = [
 [2026,'route','Toward personalized traffic demand management: insights into route choice diversity from high-resolution passenger vehicle trajectory data','Deng, J., Chen, X., & Yuan, Q.','International Journal of Transportation Science and Technology · In press','10.1016/j.ijtst.2026.01.006','choices.png',['The same route feature can matter differently to commuters and other drivers, and its influence can change between the morning and evening.','同一种路径属性对通勤与非通勤驾驶人的影响有所差异，也会随早晚出行时段而变化。']],
 [2026,'electric','Optimizing electric vehicle charging patterns and infrastructure for grid decarbonization','Liao, C., Deng, J., Chen, X. M., & Yuan, Q.','Communications Sustainability · 1, 43','10.1038/s44458-026-00037-7','grid.jpg', ['In our Shanghai scenario, flexible charging with planned station deployment cuts projected cumulative CO₂ emissions from power dispatch losses by 6.92% over 2018–2035.','在上海情景模拟中，结合充电站布局实施灵活充电调度，预计可使 2018—2035 年电力调度损耗引起的累计二氧化碳排放减少 6.92%。']],
 [2025,'route','Heterogeneity in route choice during peak hours: Implications on travel demand management','Deng, J., Li, T., Yang, Z., Yuan, Q., & Chen, X.','Travel Behaviour and Society · 38, 100922','10.1016/j.tbs.2024.100922','peaks.png',['Trajectories from over 3,000 vehicles show that departure time, distance and traffic signals affect route variability differently on the way to work and on the way home.','对 3,000 多辆车的轨迹分析表明，出发时间、出行距离和信号灯数量对早晚通勤路径变化的影响存在差异。']],
 [2025,'electric','Managing urban freight electrification: spatial insights into battery electric truck delivery demand','Deng, J., Yuan, Q., Liu, B., & Chen, X.','International Journal of Digital Earth · 18(2), 2577293','10.1080/17538947.2025.2577293','deliveries.jpg',['We examined how the built environment relates to delivery demand using GPS records from 2,652 battery electric trucks in Shanghai.','研究利用上海 2,652 辆纯电动货车的 GPS 轨迹，分析建成环境与配送需求的空间关系。']],
 [2025,'route','Unveiling route choice preferences and classifying travelers based on distinct travel patterns using trajectory data','Deng, J., Yang, Y., Li, T., Gao, L., Bachmann, C., & Chen, X.','Case Studies on Transport Policy · 19, 101399','10.1016/j.cstp.2025.101399','patterns.png'],
 [2025,'route','Electric vehicle drivers’ choices of expressway usage and peak avoidance: an empirical analysis considering the random effects among individuals','Deng, J., Chen, X., & Yuan, Q.','Transportation Planning and Technology · 48(8), 1711–1738','10.1080/03081060.2024.2422400','expressway.png'],
 [2025,'transit','Identifying the key factors of intermodal travel using interpretative ensemble learning','Ye, J., Gao, L., & Deng, J.','International Journal of Transportation Science and Technology · 19, 223–239','10.1016/j.ijtst.2024.09.004','intermodal.jpg'],
 [2024,'route','Taking the same route every day? An empirical investigation of commuting route stability using personal electric vehicle trajectory data','Deng, J., Gao, L., Chen, X., & Yuan, Q.','Transportation · 51, 1547–1573','10.1007/s11116-023-10377-1','commute.png',['Departure time, the density of nearby roads and the reliability of expressways help explain how consistently commuters follow the same route.','通勤路径是否稳定，与出发时间、起讫点附近的路网密度和快速路运行可靠性等因素有关。']],
 [2024,'transit','Heterogeneous impacts of the built environment on survival of customized bus services across the downtown and suburbs','Liu, Y., Xiao, T., Deng, J., Li, T., Yang, L., & Yuan, Q.','Journal of Transport Geography · 118, 103938','10.1016/j.jtrangeo.2024.103938','bus-lifetime.jpg'],
 [2023,'transit','Financial sustainability versus social equity: Design and performance of a hybrid city bus system','Deng, J., Chen, P., Chen, X., Li, T., & Yuan, Q.','Journal of Public Transportation · 25, 100044','10.1016/j.jpubtr.2023.100044','bus.png'],
 [2023,'route','Who are on the road? A study on vehicle usage characteristics based on one-week vehicle trajectory data','Deng, J., Cui, Y., Chen, X., Bachmann, C., & Yuan, Q.','International Journal of Digital Earth · 16(1), 1962–1984','10.1080/17538947.2023.2218117','usage.jpg'],
 [2023,'electric','Footprints of goods movements: Spatial heterogeneity of heavy-duty truck activities and its influencing factors in the urban context','Yang, Z., Chen, X., Deng, J., Li, T., & Yuan, Q.','Journal of Transport Geography · 113, 103737','10.1016/j.jtrangeo.2023.103737','freight.png'],
 [2020,'transit',['Integrated design of station sites and network of bus microcirculation system in open communities','开放式小区公交微循环站点与线网综合设计'],['Deng, J., Song, R., Chen, X., Wang, T., & Wang, B.','邓吉浩，宋瑞，陈小鸿，王天实，王柏豪'],['Journal of Beijing Jiaotong University · 44(1), 34–41','北京交通大学学报 · 44(1), 34–41'],'10.11860/j.issn.1673-0291.20190071','beijing.png'],
 [2020,'transit','Integrating affordable housing with transit: Where are the transit deserts?','Chen, P., & Deng, J.','Findings','10.32866/001c.17244','housing.png']
];
const modules={
 research:['Research','研究'],team:['Team','团队'],publications:['Publications','论文'],
 grants:['Grants','科研项目'],awards:['Awards','荣誉奖励'],opportunities:['Admissions','招生']
};
const email='jhdeng1994@163.com';
const scholar='https://scholar.google.com/citations?user=zSVGxH0AAAAJ';
const topics=[
 ['maintenance',['Intelligent Maintenance of High-Speed Maglev Guideways','高速磁浮轨道智能运维'],'var(--sage)'],
 ['planning',['High-Speed Maglev System Planning','高速磁浮交通系统规划'],'var(--ochre)'],
 ['behavior',['Intelligent Urban Travel Demand Management','城市出行需求智能调控'],'var(--plum)']
];
const overview=[
 [['Data sources','数据来源'],
  [['Inspection images','巡检影像'],['UAV · Guideway · Ground','无人机 · 沿轨 · 地面']],
  [['Monitoring data','监测数据'],['Geometry · Structural response','轨道线形 · 结构响应']],
  [['Ticketing and timetable data','票务与时刻数据'],['Rail · Air','铁路 · 民航']],
  [['Trajectories of new energy cars, trucks and sanitation vehicles','新能源小汽车、货车、环卫车轨迹数据'],['GPS · Charging records','定位数据 · 充电记录']]],
 [['Methods','研究方法'],[['Computer vision','计算机视觉'],['Component detection · Damage recognition','部件检测 · 表观损伤识别']], [['Condition assessment','状态评估'],['Sensor fusion · Predictive maintenance','多源感知融合 · 预测性维护']], [['Corridor analysis','走廊分析'],['Accessibility · Service competition','可达性 · 运输方式竞合']], [['Travel behavior modeling','出行行为建模'],['Discrete choice · Preference heterogeneity','离散选择 · 偏好异质性']], [['Spatial analysis','空间分析'],['Spatial econometrics · Machine learning','空间计量 · 机器学习']]],
 [['Applications','应用方向'],
  [topics[0][1],['AI agents and system development · Inspection technologies and methods','智能体与系统开发 · 巡检技术与方法']],
  [topics[1][1],['Intercity demand · Service design','城际客流 · 运输服务设计']],
  [topics[2][1],['Route choice · Traffic management','路径选择 · 交通需求管理'],['Freight and vehicle electrification','货运与交通电动化']]]
];
const projects=[
 [
  ['guideway-twin.png',
   ['AI agents for autonomous inspection','智能体驱动的自主式运维系统'],
   ['“Recheck the stator bolts on this span.” I am developing an AI agent that translates a request like this into locations, camera angles and a sequence of tasks. The goal is to coordinate drones, track-mounted platforms and ground robots, then return the images, component locations and findings for review.',
    '“复查这段梁上的定子螺栓。”我研究如何让智能体把这样的自然语言指令转化为巡检位置、拍摄角度和作业顺序，调度无人机、沿轨平台与地面机器人自主采集，回传原始数据、部件位置和分析结果，供工程师复核。'],
   ['Prototype digital twin showing the components of a high-speed maglev guideway.','高速磁浮轨道数字孪生原型界面与部件分解视图。'],
   ['Maglev guideway visualization prototype','磁浮轨道可视化平台原型']],
  [['stator.jpeg','spalling.png'],
   ['Surface defects and damage progression','表观质量与损伤演化识别'],
   ['A shadow can resemble a patch of missing coating. I compare images of the same component across inspections to separate changes in lighting from corrosion on bolts and coating loss on stator teeth. Tracking the affected area helps identify sites where damage is spreading.',
    '定子齿面上的暗斑，是阴影还是环氧层剥落？我研究如何在弱光、遮挡和拍摄角度变化下定位螺栓与定子铁芯，分割锈蚀和剥落区域，再将历次影像配准到同一部件，判断损伤是否扩展。'],
   ['Stator teeth and the corresponding mask of suspected coating loss.','定子铁芯齿面原始影像与疑似环氧层剥落区域掩膜。'],
   ['Fei Peng, Tongji University, Fig. 4.16 (a, c)','彭菲，同济大学硕士学位论文，图 4.16（a、c）']],
  [['sensors.jpeg','spectrum.png'],
   ['Guideway geometry and irregularity spectra','线形状态重构与不平顺谱分析'],
   ['I align acceleration and air-gap measurements by distance along the line to reconstruct the profiles of the stator and guidance surfaces. Spectral analysis reveals which wavelengths dominate. Comparing repeated runs helps locate persistent deviations for a field check.',
    '列车经过同一区段时，振动变化来自车速差异，还是轨道线形发生了变化？我将加速度与气隙信号按里程对齐，重构定子面和导向面的不平顺，通过谱分析识别主导波长，再对比多次检测结果，定位需复测的区段。'],
   ['Sensor installation and a measured stator-surface irregularity spectrum estimated with different window functions.','传感器安装位置与不同窗函数下的定子面不平顺谱估计。'],
   ['Mingbo Liu, Tongji University, Figs. 3.3 and 5.3','刘鸣博，同济大学硕士学位论文，图 3.3、图 5.3']],
  [['monitor.png','mark-a.png','mark-b.png'],
   ['Structural response and connection integrity','结构性能监测与连接状态诊断'],
   ['How much of a change in beam response can temperature or train speed explain? I compare vibration, strain and tilt under similar conditions. If several sensors show a persistent shift, bolt witness marks provide an independent check to guide the next inspection.',
    '同一根梁的振动增强，可能与温度或列车通过速度有关。我研究如何在可比工况下建立振动、应变与倾角基准，识别多个测点持续出现的异常，再结合连接螺栓标记线的相对位移，确定优先复核的部位。'],
   ['Monitoring setup and two examples of measuring the separation between bolt witness marks.','钢梁连接部位的监测装置与两组螺栓标记线间距检测结果。'],
   ['Fei Peng, Tongji University, Figs. 3.33 and 3.37','彭菲，同济大学硕士学位论文，图 3.33、图 3.37']]
 ],
 [
  ['utility.png',['Door-to-door travel utility','动力学特征与门到门出行效用'],
   ['A faster train saves time between stations. How much of that saving reaches the passenger? I combine access, waiting and travel times with arrival reliability and ride comfort estimated from vehicle–guideway dynamics to compare complete journeys by maglev, high-speed rail and air.',
    '磁浮在站间节省的时间，有多少能转化为旅客全程的时间收益？我将接驳、候车、在途和延误时间分别计量，利用车轨动力学响应估计乘坐舒适度，研究舒适性与到达可靠性如何改变旅客对时间的评价。'],
   ['Fig. 5 · Measuring travel utility from journey times, ride comfort and reliability.','图 5 · 考虑动力学特征的高速磁浮广义时空效用测度。']],
  ['demand.png',['Passenger choice and demand over time','客群选择行为与需求动态演变'],
   ['Who would switch to maglev first? I combine observed trips with survey choices to estimate how trust, perceived safety and habit shape adoption. I then examine how sold-out trains or flights, and the time people need to become familiar with maglev, affect ridership after opening.',
    '哪些旅客会率先改乘磁浮？我结合真实出行记录与假设情景下的选择调查，辨析技术信任、安全感知与出行惯性的影响，再考察高铁和航班满载引起的客流外溢，以及旅客逐渐接受新方式的过程，推演开通后的客流变化。'],
   ['Fig. 6 · Linking individual choices to corridor demand under capacity constraints.','图 6 · 从个体选择到运力约束下的走廊需求演变。']],
  ['competition.png',['Competition, fares and service frequency','多方式动态竞争与运力运价适配'],
   ['If maglev adds departures, how might rail and airline operators respond? I use multi-agent reinforcement learning to simulate successive fare and frequency decisions under capacity and headway constraints, and identify the demand levels at which maglev service can be sustained.',
    '磁浮加密班次后，高铁与民航如何调整服务，客流又会如何重新分配？我利用多智能体强化学习模拟三方在运力和最小追踪间隔约束下的连续决策，识别适合磁浮持续运营的需求条件及相应的班次与票价组合。'],
   ['Fig. 7 · How maglev, high-speed rail and air services respond to one another.','图 7 · 高速磁浮、高铁与民航动态竞争及运力运价适配。']]
 ]
];
const sources={
 0:['Fig. 2 · Observed route and alternatives generated under five routing strategies.','图 2 · 实际路径与五种策略生成的备选路径。'],
 1:['Fig. 1 · How EV charging schedules and station locations affect the power grid.','图 1 · 电动汽车充电调度、充电站布局与电网运行的关系。'],
 2:['Fig. 7 · Route variability and trip characteristics during the morning commute.','图 7 · 早高峰通勤路径变化与出行特征的关系。'],
 3:['Fig. 5 · Spatial variation in local coefficients for midday electric truck deliveries.','图 5 · 午间纯电动货车配送需求模型的局部回归系数空间分布。'],
 4:['Fig. 5 · Estimating route preferences and identifying three traveler groups.','图 5 · 路径偏好测度与三类出行者识别方法。'],
 5:['Fig. 1 · Modeling expressway use and peak avoidance among commuting and other vehicles.','图 1 · 通勤与非通勤车辆的快速路使用和错峰出行选择模型。'],
 6:['Fig. 1 · Interpretable ensemble modeling for intermodal travel.','图 1 · 联程出行关键因素的可解释集成学习框架。'],
 8:['Fig. 1 · Customized bus routes, stops and origin–destination flows in Shanghai.','图 1 · 上海定制公交线路、站点和起讫点间客流分布。'],
 7:['Identifying commuting trips and measuring route stability.','通勤出行识别及路径稳定性度量。'],
 9:['Comparing routes to the Hongqiao transport hub in Shanghai.','上海虹桥综合交通枢纽出行路径比较。'],
 10:['Fig. 6 · Identifying regular trips and their timing.','图 6 · 规律性出行及其时间模式识别。'],
 11:['Freight hub accessibility and parking availability in Shanghai.','上海货运枢纽可达性与停车设施供给。'],
 12:['Bus routes and stops within an open residential community.','开放式小区公交微循环线路和站点。'],
 13:['Spatial analysis of housing and public transport access in Seattle.','西雅图住房与公共交通可达性的空间分析。']
};
const venues={0:'IJTST',1:'Communications Sustainability',2:'Travel Behaviour and Society',3:'International Journal of Digital Earth',4:'Case Studies on Transport Policy',5:'Transportation Planning and Technology',7:'Transportation',9:'J. Public Transportation',10:'International Journal of Digital Earth',11:'J. Transport Geography',12:'J. Beijing Jiaotong Univ.',13:'Findings'};
const stories={
 2:['For more than 3,000 vehicles, the links between route variability and departure time, trip distance and traffic signals differed between morning and evening commutes.','3,000 多辆车的轨迹显示，出发时间、行程距离和信号灯数量与路径变化的关系，在上班和下班途中各有差异。'],
 4:['With trajectories from 4,551 electric cars in Shanghai, we identified three groups of drivers. Drivers who often changed routes differed in how closely their choices matched their measured preferences.','我们利用上海 4,551 辆家用电动汽车的轨迹识别出三类驾驶人。即使同样经常换路，实际选择与个人路径偏好的吻合程度也有差异。'],
 5:['We compared 3,064 commuter EVs with 2,690 other EVs in Shanghai. Trip purpose, distance and direction helped explain differences in expressway use and peak avoidance.','对比上海 3,064 辆通勤电动汽车和 2,690 辆非通勤电动汽车，分析出行目的、距离与方向如何影响快速路使用和错峰选择。'],
 0:['We compared observed routes with alternatives to see why commuters and other drivers respond differently to the same road conditions.','将实际行车路径与备选路径进行比较，考察相同道路条件下通勤与非通勤驾驶人的选择差异。'],
 1:['Flexible EV charging and station planning could cut cumulative CO₂ emissions from electricity dispatch losses by 6.92% in our Shanghai scenario for 2018–2035.','上海情景模拟表明，灵活充电与充电站布局相结合，可使 2018—2035 年调度损耗引起的累计二氧化碳排放减少 6.92%。'],
 3:['Delivery activity among 2,652 electric trucks in Shanghai peaked around midday. The association with charging station density was also strongest then.','上海 2,652 辆纯电动货车的配送活动在午间最为集中，充电站密度与配送需求的关联也主要出现在这一时段。'],
 7:['Do commuters take the same route every day? We examined how departure time, road density and expressway reliability relate to route stability.','通勤者每天走同一条路吗？我们分析了出发时间、路网密度和快速路运行可靠性与通勤路径稳定性的关系。'],
 9:['We examined how a hybrid bus system in Shanghai could cover operating costs while preserving access to public transport.','以上海为例，研究组合式公交系统如何兼顾财务可持续性与公共交通服务公平。'],
 10:['A week of vehicle trajectories reveals how regularly people travel and how those patterns vary across types of vehicle use.','利用一周连续轨迹，识别不同使用类型车辆的规律性出行及其时间分布。'],
 11:['We examined how heavy-duty truck activity varies across Shanghai and how it relates to freight hubs and parking supply.','分析上海重型货车活动的空间差异，以及这些差异与货运枢纽和停车供给的联系。'],
 12:['We studied how to choose neighborhood bus stops and routes together when residential streets open to through traffic.','研究小区道路开放后，如何统筹微循环公交的站点选择与线网设计。'],
 13:['Where does affordable housing lack adequate transit? We mapped gaps in access across Seattle.','把保障性住房分布与公共交通服务相对照，识别西雅图公交可达性较弱的地区。']
};

let cn=false;
const embedded={};
const asset=name=>embedded[name]||'jd-img-'+name;
const t=(en,zh)=>cn?zh:en;
const loc=x=>Array.isArray(x)?x[+cn]:x;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const ext=(url,text,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+text+'</a>';
const doi=i=>'https://doi.org/'+papers[i][5];
const faculty=()=>t('https://tjjt.tongji.edu.cn/info/3063/11849.htm','https://tjjt.tongji.edu.cn/info/3062/11848.htm');
const brand=()=>t('Jihao (Alex) Deng, Ph.D.','邓吉浩');
const menu=page=>Object.entries(modules).map(([id,name])=>'<a href="#'+id+'"'+(page===id?' aria-current="page"':'')+'>'+loc(name)+'</a>').join('');
const foot=()=>'<a href="#sitemap">'+t('Sitemap','网站地图')+'</a><p>© 2026 '+t('Jihao (Alex) Deng','邓吉浩')+' · '+t('Tongji University','同济大学')+'</p>';
function side(){
 const links=[
  [t('Shanghai, China','中国上海'),'', '<path d="M12 22S5 14 5 9a7 7 0 1114 0c0 5-7 13-7 13Z"/><circle cx="12" cy="9" r="2.4"/>'],
  [t('Tongji University','同济大学'),faculty(),'<path d="M2 8L12 3l10 5H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20"/>'],
  [t('Email','电子邮箱'),'mailto:'+email,'<rect x="2" y="4" width="20" height="16" rx="1.5"/><path d="m3 6 9 7 9-7"/>'],
  ['LinkedIn','https://www.linkedin.cn/incareer/in/jihao-deng1994/zh-cn','in'],
  [t('Google Scholar','谷歌学术'),scholar,'<path d="m1 9 11-6 11 6-11 6L1 9Zm4 3v5q7 5 14 0v-5m3-3v8"/>'],
  ['ORCID','https://orcid.org/0000-0002-6204-1081','iD']
 ];
 const items=links.map(([name,url,s])=>{
  const icon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9">'+(s.length>2?s:'<rect width="24" height="24" rx="'+(s==='iD'?12:3)+'" fill="currentColor" stroke="none"/><text x="12" y="17" font-size="'+16+'" fill="white" stroke="none" text-anchor="middle" font-weight="bold">'+s+'</text>')+'</svg>';
  return '<li>'+(url?ext(url,icon+name):'<span>'+icon+name+'</span>')+'</li>';
 }).join('');
 return '<a href="#home"><img class="portrait" src="'+asset('jihao-deng.webp')+'" alt="Jihao Deng · 邓吉浩" width="175" height="175"></a><div><h3>'+t('Jihao (Alex) Deng','邓吉浩')+'</h3><p>'+t('Intelligent track maintenance, <span class="keep">transport systems planning,</span> <span class="keep">travel behavior</span>','<span class="keep">轨道智能运维、</span><span class="keep">交通系统规划、</span><span class="keep">出行行为</span>')+'</p></div><button class="follow" aria-expanded="false">'+t('Follow','联系我')+'</button><div class="contacts"><ul>'+items+'</ul></div><div class="visit-slot">'+globe()+'</div>';
}
// Centroids are for displaying country or region totals only. No visitor locations.
const regionPositions={"AD":[241.8,59.7],"AE":[306.8,87.2],"AF":[319.1,72.4],"AG":[162.8,97.2],"AI":[161.4,95.5],"AL":[263.3,61.7],"AM":[292.5,63.1],"AO":[262.0,140.2],"AR":[162.4,174.0],"AS":[25.8,143.1],"AT":[255.8,52.4],"AU":[405.0,159.8],"AW":[152.0,103.9],"AX":[260.7,35.0],"AZ":[295.6,63.0],"BA":[260.4,57.3],"BB":[165.1,103.0],"BD":[351.3,87.2],"BE":[245.1,48.0],"BF":[237.8,104.2],"BG":[269.1,59.4],"BH":[302.0,83.5],"BI":[277.9,127.2],"BJ":[242.9,108.1],"BL":[161.6,96.0],"BM":[162.0,74.7],"BN":[385.4,115.3],"BO":[159.2,146.8],"BQ":[154.1,104.4],"BR":[173.2,138.1],"BS":[144.1,86.2],"BT":[350.5,81.9],"BW":[269.4,154.7],"BY":[270.4,44.0],"BZ":[129.2,97.0],"CA":[132.9,38.2],"CC":[361.9,140.1],"CD":[269.9,126.4],"CF":[265.8,112.6],"CG":[259.2,123.4],"CH":[249.2,53.5],"CI":[232.9,111.1],"CK":[41.9,153.4],"CL":[155.3,177.1],"CM":[256.0,113.9],"CN":[363.1,68.4],"CO":[147.5,116.5],"CR":[133.9,107.6],"CU":[142.2,90.5],"CV":[210.5,100.3],"CW":[153.2,104.4],"CX":[373.2,137.5],"CY":[279.4,70.9],"CZ":[257.0,49.3],"DE":[251.3,47.4],"DJ":[293.5,105.0],"DK":[249.9,40.3],"DM":[163.1,99.8],"DO":[152.2,94.5],"DZ":[243.2,80.8],"EC":[140.7,124.4],"EE":[267.1,37.0],"EG":[276.5,83.3],"EH":[225.1,86.5],"ER":[288.4,99.6],"ES":[235.8,62.9],"ET":[289.9,109.5],"FI":[266.2,29.2],"FJ":[462.1,148.4],"FK":[174.7,197.9],"FM":[431.8,111.4],"FO":[233.1,32.5],"FR":[242.6,53.8],"GA":[254.8,123.2],"GB":[237.1,43.5],"GD":[162.3,104.6],"GE":[290.3,60.2],"GF":[173.8,115.0],"GG":[237.2,49.7],"GH":[238.4,110.6],"GI":[233.6,69.1],"GL":[202.2,16.6],"GM":[220.6,102.5],"GN":[226.1,106.9],"GP":[163.0,98.4],"GQ":[253.1,119.8],"GR":[266.4,64.4],"GS":[200.5,201.5],"GT":[126.8,99.2],"GU":[421.8,102.5],"GW":[221.0,104.6],"GY":[165.4,115.2],"HK":[381.2,89.5],"HN":[131.4,100.5],"HR":[257.8,56.8],"HT":[150.1,94.4],"HU":[261.8,52.9],"ID":[384.4,122.6],"IE":[231.3,44.5],"IL":[281.9,76.0],"IM":[235.2,43.1],"IN":[338.3,88.6],"IO":[331.5,133.0],"IQ":[292.5,73.6],"IR":[305.3,74.4],"IS":[221.3,28.5],"IT":[254.0,58.3],"JE":[237.7,50.1],"JM":[143.6,95.6],"JO":[284.4,76.3],"JP":[402.6,69.2],"KE":[287.9,121.3],"KG":[326.6,61.2],"KH":[371.9,103.6],"KI":[459.1,120.1],"KM":[294.5,139.4],"KN":[161.7,96.8],"KP":[388.5,63.2],"KR":[391.6,68.6],"KW":[297.8,79.1],"KY":[138.7,93.9],"KZ":[315.5,51.5],"LA":[369.3,95.2],"LB":[282.9,72.3],"LC":[163.4,101.7],"LI":[250.7,53.0],"LK":[341.9,110.9],"LR":[228.1,112.8],"LS":[274.2,165.8],"LT":[265.6,41.6],"LU":[246.6,49.3],"LV":[266.4,39.5],"LY":[262.0,82.5],"MA":[229.8,78.3],"MC":[248.5,58.0],"MD":[272.0,52.9],"ME":[262.2,59.3],"MF":[161.3,95.7],"MG":[298.1,150.6],"MH":[456.3,111.7],"MK":[265.2,61.0],"ML":[235.6,96.9],"MM":[359.7,91.4],"MN":[356.3,53.5],"MO":[380.5,89.6],"MP":[422.6,99.9],"MQ":[163.4,100.8],"MR":[227.2,92.6],"MS":[162.2,97.7],"MT":[257.2,69.4],"MU":[311.4,151.8],"MV":[333.0,116.1],"MW":[283.0,141.5],"MX":[113.6,87.1],"MY":[385.2,117.0],"MZ":[284.3,147.5],"NA":[261.2,154.7],"NC":[445.2,153.4],"NE":[251.6,96.8],"NF":[444.2,164.9],"NG":[250.1,108.2],"NI":[133.1,103.4],"NL":[246.0,45.7],"NO":[252.2,29.1],"NP":[342.4,80.7],"NR":[451.4,123.0],"NU":[28.4,150.1],"NZ":[435.6,186.9],"OM":[309.6,92.0],"PA":[138.9,109.7],"PE":[146.1,135.7],"PF":[53.3,147.9],"PG":[422.4,132.0],"PH":[392.2,99.1],"PK":[324.2,78.2],"PL":[261.2,45.9],"PM":[176.4,53.2],"PN":[80.1,159.0],"PR":[157.1,95.5],"PS":[282.5,75.3],"PT":[230.6,63.9],"PW":[409.9,111.5],"PY":[167.9,156.4],"QA":[302.9,85.0],"RE":[308.8,152.9],"RO":[268.3,54.9],"RS":[263.8,57.2],"RU":[341.6,32.9],"UA":[274.8,50.2],"RW":[277.9,125.2],"SA":[294.8,86.8],"SB":[440.9,133.8],"SC":[310.2,129.1],"SD":[277.4,98.8],"SE":[256.8,31.4],"SG":[371.5,120.3],"SH":[232.9,145.6],"SI":[256.9,54.5],"SJ":[254.0,12.9],"SK":[261.8,50.8],"SL":[225.1,109.7],"SM":[254.3,57.7],"SN":[221.8,101.2],"SO":[297.9,115.3],"SR":[169.2,116.2],"SS":[278.2,111.5],"ST":[248.5,121.7],"SV":[128.4,102.1],"SX":[161.4,95.7],"SY":[286.0,70.7],"SZ":[278.5,161.1],"TC":[151.8,90.7],"TD":[263.3,99.7],"TF":[317.5,194.5],"TG":[241.3,109.9],"TH":[366.6,100.2],"TJ":[323.5,65.5],"TK":[24.0,136.0],"TL":[399.0,135.1],"TM":[309.5,64.7],"TN":[251.4,72.0],"TO":[22.7,153.2],"TR":[281.5,64.9],"TT":[162.7,106.9],"TV":[466.2,134.7],"TW":[389.2,87.4],"TZ":[283.9,131.4],"UG":[281.0,120.3],"UM":[23.8,80.7],"US":[124.0,64.1],"UY":[172.7,170.4],"UZ":[313.3,60.8],"VA":[254.4,60.6],"VC":[163.1,102.9],"VE":[156.4,111.7],"VG":[159.5,95.1],"VI":[159.0,95.3],"VN":[374.9,98.8],"VU":[449.1,144.6],"WF":[18.7,141.7],"WS":[24.4,142.5],"YE":[299.5,98.9],"YT":[296.9,141.0],"ZA":[270.5,164.8],"ZM":[274.8,141.9],"ZW":[277.1,150.0],"XK":[264.1,59.6]};
let traffic=null, mapState='preview';
const expandIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5M8 17H3v-5"/></svg>';
function globe(large=false){
 const [count,regions]=traffic?[traffic.total,traffic.regions]:[null,[]];
 const n=x=>x==null?'—':x.toLocaleString(cn?'zh-CN':'en-US');
 const markers=regions.map(code=>{
  const xy=regionPositions[code];
  return xy?'<circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+(large?3.2:5.1)+'"/>':'';
 }).join('');
 const map='<span class="atlas"><img src="'+asset('world.svg')+'" width="480" height="212" alt=""><svg viewBox="0 0 480 212" aria-hidden="true">'+markers+'</svg></span>';
 const label=t('Visitor map','访客地图');
 const counts='<span class="totals"><span><b>'+n(count)+'</b> '+t(count===1?'visit':'visits','次访问')+'</span><span><b>'+n(traffic?regions.length:null)+'</b> '+t(regions.length===1?'region':'regions','个地区')+'</span></span>';
 const status=mapState==='online'?counts:'<span class="map-status">'+(mapState==='error'?t('Counts unavailable','统计暂时无法获取'):mapState==='loading'?t('Loading…','正在加载…'):t('Counting not enabled','访问统计尚未启用'))+'</span>';
 if(!large)return '<button class="reach" type="button" aria-haspopup="dialog"><span class="map-head">'+label+expandIcon+'</span>'+map+status+'</button>';
 const message=mapState==='preview'?t('Visitor counting is not enabled yet.','访问统计尚未启用。'):
  mapState==='error'?t('Visit counts are temporarily unavailable.','访问统计暂时无法获取。'):
  mapState==='loading'?t('Loading visit counts…','正在获取访问统计…'):
  t('Each marker represents a country or region, not a precise location. Repeat visits in the same tab count once per 30 minutes.','标记表示访问来源所在的国家或地区。同一标签页 30 分钟内的访问计为一次。');
 let names='';
 if(regions.length){
  const formatter=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames([cn?'zh-Hans':'en'],{type:'region'}):null;
  names='<ul>'+regions.map(code=>formatter?.of(code)||code).sort((a,b)=>a.localeCompare(b,cn?'zh-Hans':'en')).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
 }
 return '<div class="detail-map">'+map+counts+'<p>'+message+'</p>'+names+'</div>';
}
function updateMap(){
 const slot=document.querySelector('.visit-slot');
 if(slot)slot.innerHTML=globe();
 if(document.querySelector('dialog[open] .detail-map'))document.querySelector('#picture').innerHTML=globe(true);
}
async function loadVisits(){
 const api=document.querySelector('meta[name="visitor-api"]').content;
 if(!api || location.protocol!=='https:' || !api.startsWith('https://'))return;
 const key='jd.visit.time',now=Date.now();
 let record=true;
 try {const last=Number(sessionStorage.getItem(key));record=!last||now<last||now-last>=1800000}catch{}
 mapState='loading';updateMap();
 try{
  const response=await fetch(api,{method:record?'POST':'GET',mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6500)});
  if(!response.ok)throw Error();
  const {total,regions}=await response.json();
  if(!Number.isSafeInteger(total)||total<0||!Array.isArray(regions)||regions.length>total||regions.some(x=>!(/^[A-Z]{2}$/.test(x))))throw Error();
  traffic={total,regions:[...new Set(regions)]};
  mapState='online';
  if(record)try{sessionStorage.setItem(key,String(now))}catch{}
 }catch{mapState='error'}
 updateMap();
}
const plates=["<svg class=\"plate\" viewBox=\"0 0 266 102\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"#bacfdd\" stroke-width=\".8\"><path d=\"M12 73L125 37 249 72M33 83l98-31 97 29M27 62l110 36 104-34\" stroke-dasharray=\"2 4\"/></g><g transform=\"translate(0 28)\"><path d=\"M42 41L126 16 220 43 135 70Z\" fill=\"#edf6f8\" stroke=\"#648caf\"/><path d=\"M61 47L147 22M90 56L175 30M115 64L200 37M64 35L158 62M84 29L179 56M104 23L200 49\" stroke=\"#91b4c7\" stroke-width=\".75\"/></g><g transform=\"translate(0 14)\"><path d=\"M42 41L126 16 220 43 135 70Z\" fill=\"#ddeff4\" stroke=\"#648caf\"/><path d=\"M61 47L147 22M90 56L175 30M115 64L200 37M64 35L158 62M84 29L179 56M104 23L200 49\" stroke=\"#91b4c7\" stroke-width=\".75\"/></g><g transform=\"translate(0 0)\"><path d=\"M42 41L126 16 220 43 135 70Z\" fill=\"#f7fbfe\" stroke=\"#648caf\"/></g><path d=\"M42 41v28m93 1v28m85-55v28\" stroke-width=\"1\" stroke-dasharray=\"1 3\"/><path d=\"M43 41l83-25 94 27-85 27Z\" fill=\"#f7fbfe\" stroke=\"#4f799e\"/><path d=\"M62 35l92 29M87 28l92 28M108 22l94 27M69 49l83-25M90 56l84-26M116 64l83-27M79 41l18-5M128 40l18 6M158 33l9-3\" stroke=\"#b4ccda\" stroke-width=\".85\"/><path d=\"M77 51Q99 42 120 51T161 49Q176 41 197 37L190 35Q168 38 157 45T121 46Q98 37 70 49Z\" fill=\"#c0e4ea\" stroke=\"none\"/><path d=\"M77 39L102 32 128 40 115 44 139 52 174 41\" stroke=\"#0a7b86\" stroke-width=\"2.4\"/><circle cx=\"77\" cy=\"39\" r=\"3.1\" fill=\"#0a7b86\" stroke=\"white\"/><circle cx=\"102\" cy=\"32\" r=\"3.1\" fill=\"#0a7b86\" stroke=\"white\"/><circle cx=\"139\" cy=\"52\" r=\"3.1\" fill=\"#0a7b86\" stroke=\"white\"/><ellipse cx=\"174\" cy=\"41\" rx=\"12\" ry=\"3.4\" fill=\"#198293\" stroke=\"none\" opacity=\".2\"/><path d=\"M174 40C171 36 161 26 161 17A13 13 0 0 1 187 17C187 26 177 36 174 40Z\" fill=\"#1b5c8c\" stroke=\"white\" stroke-width=\"1.6\"/><circle cx=\"174\" cy=\"17\" r=\"4.1\" fill=\"white\" stroke=\"white\"/></svg>","<svg class=\"plate\" viewBox=\"0 0 266 102\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M22 55L178 33L244 73L88 95Z\" stroke=\"#bdd2df\" fill=\"#f2f7fa\"/><path d=\"M22.0 55.0L88.0 95.0\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M41.5 52.2L107.5 92.2\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M61.0 49.5L127.0 89.5\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M80.5 46.8L146.5 86.8\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M100.0 44.0L166.0 84.0\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M119.5 41.2L185.5 81.2\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M139.0 38.5L205.0 78.5\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M158.5 35.8L224.5 75.8\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M178.0 33.0L244.0 73.0\" stroke=\"#c9dce6\" stroke-width=\".75\"/><path d=\"M55.0 59.3V75.0\" stroke=\"#6a9bbb\" stroke-dasharray=\"2 3\" stroke-width=\".85\"/><path d=\"M94.0 51.0V69.5\" stroke=\"#6a9bbb\" stroke-dasharray=\"2 3\" stroke-width=\".85\"/><path d=\"M152.5 21.7V61.25\" stroke=\"#6a9bbb\" stroke-dasharray=\"2 3\" stroke-width=\".85\"/><path d=\"M191.5 36.0V55.75\" stroke=\"#6a9bbb\" stroke-dasharray=\"2 3\" stroke-width=\".85\"/><path d=\"M211.0 38.0V53.0\" stroke=\"#6a9bbb\" stroke-dasharray=\"2 3\" stroke-width=\".85\"/><path d=\"M22.0 46.0L31.8 42.5L41.5 39.4L51.2 36.8L61.0 34.9L70.8 33.4L80.5 31.8L90.2 29.9L100.0 27.6L109.8 25.8L119.5 25.0L129.2 25.4L139.0 26.1L148.8 26.2L158.5 25.1L168.2 22.9L178.0 20.3L184.6 23.4L174.8 25.3L165.1 26.4L155.3 25.9L145.6 24.0L135.8 21.7L126.1 20.7L116.3 22.3L106.6 26.0L96.8 30.5L87.1 34.3L77.3 36.9L67.6 38.7L57.9 40.5L48.1 42.7L38.4 45.6L28.6 49.0Z\" fill=\"rgb(212,234,243)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M31.8 42.5L38.4 45.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M41.5 39.4L48.1 42.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M51.2 36.8L57.9 40.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M61.0 34.9L67.6 38.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M70.8 33.4L77.3 36.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M80.5 31.8L87.1 34.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M90.2 29.9L96.8 30.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M100.0 27.6L106.6 26.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M109.8 25.8L116.3 22.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M119.5 25.0L126.1 20.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M129.2 25.4L135.8 21.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M139.0 26.1L145.6 24.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M148.8 26.2L155.3 25.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M158.5 25.1L165.1 26.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M168.2 22.9L174.8 25.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M28.6 49.0L38.4 45.6L48.1 42.7L57.9 40.5L67.6 38.7L77.3 36.9L87.1 34.3L96.8 30.5L106.6 26.0L116.3 22.3L126.1 20.7L135.8 21.7L145.6 24.0L155.3 25.9L165.1 26.4L174.8 25.3L184.6 23.4L191.2 26.6L181.4 27.6L171.7 27.5L161.9 25.3L152.2 21.3L142.4 17.1L132.7 15.5L123.0 17.8L113.2 23.7L103.5 30.7L93.7 36.5L84.0 40.4L74.2 42.6L64.5 44.2L54.7 46.2L45.0 48.8L35.2 52.0Z\" fill=\"rgb(215,236,244)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M38.4 45.6L45.0 48.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M48.1 42.7L54.7 46.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M57.9 40.5L64.5 44.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M67.6 38.7L74.2 42.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M77.3 36.9L84.0 40.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M87.1 34.3L93.7 36.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M96.8 30.5L103.5 30.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M106.6 26.0L113.2 23.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M116.3 22.3L123.0 17.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M126.1 20.7L132.7 15.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M135.8 21.7L142.4 17.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M145.6 24.0L152.2 21.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M155.3 25.9L161.9 25.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M165.1 26.4L171.7 27.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M174.8 25.3L181.4 27.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M35.2 52.0L45.0 48.8L54.7 46.2L64.5 44.2L74.2 42.6L84.0 40.4L93.7 36.5L103.5 30.7L113.2 23.7L123.0 17.8L132.7 15.5L142.4 17.1L152.2 21.3L161.9 25.3L171.7 27.5L181.4 27.6L191.2 26.6L197.8 30.0L188.1 30.3L178.3 29.1L168.6 25.5L158.8 19.9L149.1 14.4L139.3 12.2L129.6 15.4L119.8 22.9L110.0 31.9L100.3 39.3L90.5 43.9L80.8 46.3L71.0 47.8L61.3 49.4L51.5 51.8L41.8 54.9Z\" fill=\"rgb(218,238,245)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M45.0 48.8L51.5 51.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M54.7 46.2L61.3 49.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M64.5 44.2L71.0 47.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M74.2 42.6L80.8 46.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M84.0 40.4L90.5 43.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M93.7 36.5L100.3 39.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M103.5 30.7L110.0 31.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M113.2 23.7L119.8 22.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M123.0 17.8L129.6 15.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M132.7 15.5L139.3 12.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M142.4 17.1L149.1 14.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M152.2 21.3L158.8 19.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M161.9 25.3L168.6 25.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M171.7 27.5L178.3 29.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M181.4 27.6L188.1 30.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M41.8 54.9L51.5 51.8L61.3 49.4L71.0 47.8L80.8 46.3L90.5 43.9L100.3 39.3L110.0 31.9L119.8 22.9L129.6 15.4L139.3 12.2L149.1 14.4L158.8 19.9L168.6 25.5L178.3 29.1L188.1 30.3L197.8 30.0L204.4 33.8L194.7 33.6L184.9 31.8L175.2 27.8L165.4 21.7L155.7 16.1L145.9 14.0L136.2 17.6L126.4 25.8L116.7 35.4L106.9 43.0L97.2 47.5L87.4 49.4L77.7 50.4L67.9 51.9L58.2 54.2L48.4 57.4Z\" fill=\"rgb(221,240,246)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M51.5 51.8L58.2 54.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M61.3 49.4L67.9 51.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M71.0 47.8L77.7 50.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M80.8 46.3L87.4 49.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M90.5 43.9L97.2 47.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M100.3 39.3L106.9 43.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M110.0 31.9L116.7 35.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M119.8 22.9L126.4 25.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M129.6 15.4L136.2 17.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M139.3 12.2L145.9 14.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M149.1 14.4L155.7 16.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M158.8 19.9L165.4 21.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M168.6 25.5L175.2 27.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M178.3 29.1L184.9 31.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M188.1 30.3L194.7 33.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M48.4 57.4L58.2 54.2L67.9 51.9L77.7 50.4L87.4 49.4L97.2 47.5L106.9 43.0L116.7 35.4L126.4 25.8L136.2 17.6L145.9 14.0L155.7 16.1L165.4 21.7L175.2 27.8L184.9 31.8L194.7 33.6L204.4 33.8L211.0 38.0L201.2 37.5L191.5 36.0L181.8 32.5L172.0 27.4L162.2 22.9L152.5 21.7L142.8 25.4L133.0 33.0L123.2 41.4L113.5 47.6L103.8 50.4L94.0 51.0L84.2 51.3L74.5 52.7L64.8 55.5L55.0 59.3Z\" fill=\"rgb(224,242,247)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M58.2 54.2L64.8 55.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M67.9 51.9L74.5 52.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M77.7 50.4L84.2 51.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M87.4 49.4L94.0 51.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M97.2 47.5L103.8 50.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M106.9 43.0L113.5 47.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M116.7 35.4L123.2 41.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M126.4 25.8L133.0 33.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M136.2 17.6L142.8 25.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M145.9 14.0L152.5 21.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M155.7 16.1L162.2 22.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M165.4 21.7L172.0 27.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M175.2 27.8L181.8 32.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M184.9 31.8L191.5 36.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M194.7 33.6L201.2 37.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M55.0 59.3L64.8 55.5L74.5 52.7L84.2 51.3L94.0 51.0L103.8 50.4L113.5 47.6L123.2 41.4L133.0 33.0L142.8 25.4L152.5 21.7L162.2 22.9L172.0 27.4L181.8 32.5L191.5 36.0L201.2 37.5L211.0 38.0L217.6 42.5L207.8 42.1L198.1 41.1L188.3 38.9L178.6 35.8L168.8 33.3L159.1 33.3L149.3 36.9L139.6 43.1L129.8 49.1L120.1 52.4L110.3 52.6L100.6 51.1L90.8 50.3L81.1 51.8L71.3 55.7L61.6 60.6Z\" fill=\"rgb(227,244,248)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M64.8 55.5L71.3 55.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M74.5 52.7L81.1 51.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M84.2 51.3L90.8 50.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M94.0 51.0L100.6 51.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M103.8 50.4L110.3 52.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M113.5 47.6L120.1 52.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M123.2 41.4L129.8 49.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M133.0 33.0L139.6 43.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M142.8 25.4L149.3 36.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M152.5 21.7L159.1 33.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M162.2 22.9L168.8 33.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M172.0 27.4L178.6 35.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M181.8 32.5L188.3 38.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M191.5 36.0L198.1 41.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M201.2 37.5L207.8 42.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M61.6 60.6L71.3 55.7L81.1 51.8L90.8 50.3L100.6 51.1L110.3 52.6L120.1 52.4L129.8 49.1L139.6 43.1L149.3 36.9L159.1 33.3L168.8 33.3L178.6 35.8L188.3 38.9L198.1 41.1L207.8 42.1L217.6 42.5L224.2 47.2L214.4 46.9L204.7 46.6L194.9 45.9L185.2 44.9L175.4 44.4L165.7 45.7L155.9 49.2L146.2 53.6L136.4 57.0L126.7 57.5L116.9 54.9L107.2 51.4L97.4 49.6L87.7 51.3L77.9 56.1L68.2 62.1Z\" fill=\"rgb(230,246,249)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M71.3 55.7L77.9 56.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M81.1 51.8L87.7 51.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M90.8 50.3L97.4 49.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M100.6 51.1L107.2 51.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M110.3 52.6L116.9 54.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M120.1 52.4L126.7 57.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M129.8 49.1L136.4 57.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M139.6 43.1L146.2 53.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M149.3 36.9L155.9 49.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M159.1 33.3L165.7 45.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M168.8 33.3L175.4 44.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M178.6 35.8L185.2 44.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M188.3 38.9L194.9 45.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M198.1 41.1L204.7 46.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M207.8 42.1L214.4 46.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M68.2 62.1L77.9 56.1L87.7 51.3L97.4 49.6L107.2 51.4L116.9 54.9L126.7 57.5L136.4 57.0L146.2 53.6L155.9 49.2L165.7 45.7L175.4 44.4L185.2 44.9L194.9 45.9L204.7 46.6L214.4 46.9L224.2 47.2L230.8 52.0L221.1 51.8L211.3 51.9L201.6 52.3L191.8 52.9L182.1 54.1L172.3 56.4L162.6 59.7L152.8 63.0L143.1 64.7L133.3 63.4L123.6 59.4L113.8 54.9L104.1 52.6L94.3 54.2L84.6 59.1L74.8 65.3Z\" fill=\"rgb(233,248,250)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M77.9 56.1L84.6 59.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M87.7 51.3L94.3 54.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M97.4 49.6L104.1 52.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M107.2 51.4L113.8 54.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M116.9 54.9L123.6 59.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M126.7 57.5L133.3 63.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M136.4 57.0L143.1 64.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M146.2 53.6L152.8 63.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M155.9 49.2L162.6 59.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M165.7 45.7L172.3 56.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M175.4 44.4L182.1 54.1\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M185.2 44.9L191.8 52.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M194.9 45.9L201.6 52.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M204.7 46.6L211.3 51.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M214.4 46.9L221.1 51.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M74.8 65.3L84.6 59.1L94.3 54.2L104.1 52.6L113.8 54.9L123.6 59.4L133.3 63.4L143.1 64.7L152.8 63.0L162.6 59.7L172.3 56.4L182.1 54.1L191.8 52.9L201.6 52.3L211.3 51.9L221.1 51.8L230.8 52.0L237.4 56.9L227.7 56.6L217.9 56.9L208.2 57.8L198.4 59.3L188.7 61.5L178.9 64.4L169.2 67.7L159.4 70.5L149.7 71.8L139.9 70.4L130.2 66.9L120.4 62.8L110.7 60.7L100.9 61.8L91.2 65.6L81.4 70.6Z\" fill=\"rgb(236,250,251)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M84.6 59.1L91.2 65.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M94.3 54.2L100.9 61.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M104.1 52.6L110.7 60.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M113.8 54.9L120.4 62.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M123.6 59.4L130.2 66.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M133.3 63.4L139.9 70.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M143.1 64.7L149.7 71.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M152.8 63.0L159.4 70.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M162.6 59.7L169.2 67.7\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M172.3 56.4L178.9 64.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M182.1 54.1L188.7 61.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M191.8 52.9L198.4 59.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M201.6 52.3L208.2 57.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M211.3 51.9L217.9 56.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M221.1 51.8L227.7 56.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M81.4 70.6L91.2 65.6L100.9 61.8L110.7 60.7L120.4 62.8L130.2 66.9L139.9 70.4L149.7 71.8L159.4 70.5L169.2 67.7L178.9 64.4L188.7 61.5L198.4 59.3L208.2 57.8L217.9 56.9L227.7 56.6L237.4 56.9L244.0 61.9L234.2 61.4L224.5 61.6L214.8 62.5L205.0 64.3L195.2 66.9L185.5 70.0L175.8 73.4L166.0 76.4L156.2 78.0L146.5 77.8L136.8 75.9L127.0 73.3L117.2 71.8L107.5 72.2L97.8 74.3L88.0 77.2Z\" fill=\"rgb(239,252,252)\" stroke=\"#5088ad\" stroke-width=\".95\"/><path d=\"M91.2 65.6L97.8 74.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M100.9 61.8L107.5 72.2\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M110.7 60.7L117.2 71.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M120.4 62.8L127.0 73.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M130.2 66.9L136.8 75.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M139.9 70.4L146.5 77.8\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M149.7 71.8L156.2 78.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M159.4 70.5L166.0 76.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M169.2 67.7L175.8 73.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M178.9 64.4L185.5 70.0\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M188.7 61.5L195.2 66.9\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M198.4 59.3L205.0 64.3\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M208.2 57.8L214.8 62.5\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M217.9 56.9L224.5 61.6\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M227.7 56.6L234.2 61.4\" stroke=\"#4685a3\" stroke-width=\".8\"/><path d=\"M48.4 57.4L58.2 54.2L67.9 51.9L77.7 50.4L87.4 49.4L97.2 47.5L106.9 43.0L116.7 35.4L126.4 25.8L136.2 17.6L145.9 14.0L155.7 16.1L165.4 21.7L175.2 27.8L184.9 31.8L194.7 33.6L204.4 33.8\" stroke=\"#12578d\" stroke-width=\"1.95\"/><circle cx=\"48.4\" cy=\"57.4\" r=\"3.1\" fill=\"#12578d\" stroke=\"white\"/><circle cx=\"87.4\" cy=\"49.4\" r=\"3.1\" fill=\"#12578d\" stroke=\"white\"/><circle cx=\"145.9\" cy=\"14\" r=\"3.1\" fill=\"#12578d\" stroke=\"white\"/><circle cx=\"194.7\" cy=\"33.6\" r=\"3.1\" fill=\"#12578d\" stroke=\"white\"/><path d=\"M74.8 65.3L84.6 59.1L94.3 54.2L104.1 52.6L113.8 54.9L123.6 59.4L133.3 63.4L143.1 64.7L152.8 63.0L162.6 59.7L172.3 56.4L182.1 54.1L191.8 52.9L201.6 52.3L211.3 51.9L221.1 51.8L230.8 52.0\" stroke=\"#097f87\" stroke-width=\"1.95\"/><circle cx=\"84.6\" cy=\"59.1\" r=\"3.1\" fill=\"#097f87\" stroke=\"white\"/><circle cx=\"113.8\" cy=\"54.9\" r=\"3.1\" fill=\"#097f87\" stroke=\"white\"/><circle cx=\"162.6\" cy=\"59.7\" r=\"3.1\" fill=\"#097f87\" stroke=\"white\"/><circle cx=\"230.8\" cy=\"52\" r=\"3.1\" fill=\"#097f87\" stroke=\"white\"/></svg>","<svg class=\"plate\" viewBox=\"0 0 266 102\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"#aac5d7\" stroke-width=\"1\"><path d=\"M11 73h11V55h13V38h9v-8h5v8h8v18h10V44h9V26h9v13h7v15h16V31h7V17h9v22h8V29h11V9l12 6v28h12V28h8v10h9V20h8v6h8v14h14V31h9V15h8V36h9v27\" fill=\"#e5f1f6\"/><path d=\"M28 66V60m14-18v12m6-12v9M81 30v8m38-16v12m30-18v23m40-12v8m38-13v15M13 46h14M95 22h8m99-6h11\" /></g><path d=\"M11 82L256 58M13 87l241-24M26 86l5 4v7h9v-8l6-5m48-5 8 6v9h8V84l8-7m53-5 6 6v8h7v-9l7-7m41-4 4 4v9h6V69l4-4\" stroke=\"#6088a7\" stroke-width=\"1.5\"/><path d=\"M24 78Q15 75 37 64L72 47Q82 43 100 42L246 34V58L50 78Z\" fill=\"#f9fcff\" stroke=\"#175a8b\" stroke-width=\"1.7\"/><path d=\"M40 64L73 48Q82 45 102 45L93 52L80 54Q70 55 60 64Z\" fill=\"#195986\" stroke=\"none\"/><path d=\"M30 73Q62 72 78 63L246 49V55L47 75Z\" fill=\"#108693\" stroke=\"none\"/><path d=\"M29 78L245 58M88 48L77 53m50-11v24m7-24v24m73-28v20m6-20v20\" stroke=\"#225984\" stroke-width=\"1\"/><rect x=\"100\" y=\"53.0\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 100 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"112\" y=\"52.2\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 112 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"140\" y=\"50.3\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 140 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"152\" y=\"49.5\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 152 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"164\" y=\"48.7\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 164 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"176\" y=\"47.9\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 176 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"188\" y=\"47.1\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 188 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"220\" y=\"45.0\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 220 52)\" fill=\"#20587d\" stroke=\"none\"/><rect x=\"232\" y=\"44.2\" width=\"8\" height=\"5.2\" rx=\"1.3\" transform=\"rotate(-4 232 52)\" fill=\"#20587d\" stroke=\"none\"/><path d=\"M59 68l-7 1m199-31h8m-8 6h11m-11 6h6\" stroke=\"#447da2\" stroke-width=\"1.6\"/></svg>"];
function framework(){
 return '<div class="overview">'+overview.map(([title,...rows],col)=>
  '<section><div class="figure-head">'+plates[col]+'<h2>'+loc(title)+'</h2></div><div class="series">'+rows.map(([label,...subs],i)=>{
   const name=cn&&col===0&&i===3?'<span class="keep">新能源小汽车、</span><span class="keep">货车、环卫车轨迹数据</span>':loc(label);
   const text='<span><b>'+name+'</b>'+subs.map(sub=>'<small>'+loc(sub)+'</small>').join('')+'</span>';
   return col===2?'<a class="item" href="#research/'+topics[i][0]+'">'+text+'<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></a>':'<div class="item">'+text+'</div>';
  }).join('')+'</div></section>').join('')+'</div>';
}
function home(){
 const role=ext('https://tjjt.tongji.edu.cn/info/3062/11848.htm',t('Assistant Professor','助理教授'),'role');
 const tongji=ext(t('https://en.tongji.edu.cn/p/#/','https://www.tongji.edu.cn/'),t('Tongji University','同济大学'),'university');
 const toronto=ext('https://www.mobilitynetwork.utoronto.ca/people/',t('University of Toronto','多伦多大学'),'university');
 const intro=t(
 '<p>Hello! I’m <strong>Jihao (Alex) Deng</strong> (邓吉浩), an '+role+' at the National Maglev Transportation Engineering R&D Center in the College of Transportation Engineering at '+tongji+'. I supervise doctoral and master’s students. Previously, I was a postdoctoral fellow at the '+toronto+' in Canada. I earned my Ph.D. in Transportation Engineering from <strong class="university">Tongji University</strong> in 2024 and spent part of my doctoral studies at the University of Waterloo in Canada. I received my bachelor’s degree in Traffic Engineering from Beijing Jiaotong University in 2018.</p>'+
 '<p>My primary research focus is <strong class="field">intelligent maintenance of high-speed maglev guideways</strong>. I use computer vision and data from multiple sensors to detect defects, assess component condition and prioritize repairs. I also work on <strong class="field">high-speed maglev system planning</strong> and <strong class="field">intelligent urban travel demand management</strong>. I study how travelers choose among transport modes when maglev enters an intercity corridor and how drivers choose their daily routes. As principal investigator, I have received support from the <strong class="fund">Young Scientists Fund (Category C) of the National Natural Science Foundation of China</strong> and the <strong class="fund">Pujiang Project (Category A) of the Shanghai Magnolia Talent Program</strong>. I was selected for the <strong class="fund">Shanghai High-Level Overseas Talent Program</strong>, and my dissertation received the <strong class="fund">6th National Outstanding Doctoral Dissertation Award in Transportation Engineering</strong>.</p>',
 '<p>您好！我是<strong>邓吉浩</strong>，'+tongji+'交通学院磁浮交通工程技术研究中心'+role+'、博导、硕导。此前在加拿大'+toronto+'从事博士后研究。我于 2024 年获<strong class="university">同济大学</strong>交通运输工程博士学位，博士期间赴加拿大滑铁卢大学联合培养。2018 年获北京交通大学交通工程学士学位。</p>'+
 '<p>我的主要研究方向是<strong class="field">高速磁浮轨道智能运维技术</strong>。我利用计算机视觉和多源监测数据识别磁浮轨道缺陷，评估部件状态，研究如何确定维修优先级。我也研究<strong class="field">高速磁浮交通系统规划方法</strong>和<strong class="field">城市出行需求智能调控技术</strong>，关注高速磁浮接入交通走廊后旅客如何选择交通方式，以及驾驶人如何选择日常出行路径。我主持的研究已获<strong class="fund">国家自然科学基金青年科学基金项目（C类）</strong>和<strong class="fund">上海市白玉兰人才计划浦江项目（A类）</strong>资助。入选<strong class="fund">上海市海外高层次人才计划</strong>，博士学位论文获评<strong class="fund">第六届交通运输工程全国优秀博士学位论文</strong>。</p>');
 return '<div class="intro">'+intro+'</div>'+framework()+'<hr><h1>'+t('Publications','论文发表')+'</h1><p>'+
 t('I have published <strong>27</strong> journal and conference papers, including <strong class="green">21 as first or corresponding author</strong>. My work has appeared in <i>Communications Sustainability</i>, <i>Transportation</i>, <i>Journal of Transport Geography</i> and <i>Travel Behaviour and Society</i>, among others. <a href="#publications">Selected publications</a>.',
 '已发表期刊及会议论文 <strong>27 篇</strong>，其中以<strong class="green">第一作者或通讯作者发表 21 篇</strong>。论文发表于 <i>Communications Sustainability</i>、<i>Transportation</i>、<i>Journal of Transport Geography</i>、<i>Travel Behaviour and Society</i> 等期刊。<a href="#publications">查看代表性论文</a>。')+
 '</p><div class="net"></div><div class="caption">'+t('Co-authorship network · ' + papers.length + ' journal articles','合作者网络 · 基于本站收录的 ' + papers.length + ' 篇期刊论文')+'</div><div class="stats">'+t('<b>178</b> citations · <b>6</b> h-index · <b>5</b> i10-index','被引 <b>178</b> 次 · h 指数 <b>6</b> · i10 指数 <b>5</b>')+' · '+ext(scholar,'Google Scholar')+t(', 27 August 2026','，2026 年 8 月 27 日快照')+'</div>';
}
function figure(key){
 if(key.startsWith('p')){
  const i=Number(key.slice(1)), r=papers[i];
  const credit=esc(loc(r[3]))+' ('+r[0]+'). '+ext(doi(i),esc(loc(r[2])))+(i===1?' · '+ext('https://creativecommons.org/licenses/by-nc-nd/4.0/','CC BY-NC-ND 4.0')+t(' · Unmodified',' · 原图未修改'):'');
  return [[r[6]],loc(sources[i]),credit];
 }
 const [k,j]=key.split('-'),item=projects[k][j];
 return [[item[0]].flat(),loc(item[3]),item[4]?loc(item[4]):t('NSFC Young Scientists Fund (Category C) · Project 52602551','国家自然科学基金青年科学基金项目（C类） · 52602551')];
}
function images(files,caption,loading){
 return files.map((file,i)=>'<img alt="'+(i?'':esc(caption))+'" src="'+asset(file)+'" loading="'+loading+'" decoding="async">').join('');
}
function thumb(key){
 const [files,alt]=figure(key);
 return '<button class="thumb" data-zoom="'+key+'" aria-label="'+t('Enlarge · ','放大查看 · ')+esc(alt)+'">'+images(files,alt,'lazy')+'</button>';
}
function cards(items){
 return '<div class="cards">'+items.map(key=>{
  const paper=typeof key==='number';
  const item=paper?papers[key]:projects[key[0]][key[2]];
  const label=paper?ext(doi(key),venues[key]+' '+item[0],'badge'):'<h4 class="project-title">'+loc(item[1])+'</h4>';
  return '<article class="card">'+thumb(paper?'p'+key:key)+'<div class="cardtext">'+label+'<p>'+(paper?ext(doi(key),loc(stories[key])):loc(item[2]))+'</p></div></article>';
 }).join('')+'</div>';
}
function research(){
 const sections=[
  [t('Maintenance crews have limited time between services. Which parts of a high-speed maglev guideway should they inspect first, and what measurements would resolve the uncertainty? At Tongji’s Jiading test line, I study switches and adjacent guideway spans. My goal is to connect aerial, track-mounted and ground inspections with continuous monitoring so that engineers can distinguish surface damage, changes in geometry and unusual structural responses, then decide where to send the next inspection team.',
  '高速磁浮线路的检修时间有限，哪些部位应当先查，现场还要补测什么？我以同济大学嘉定试验线的磁浮道岔及相邻轨道梁为研究对象，将空中、沿轨和地面巡检与连续监测结合起来。针对同一部件，分别追踪表观损伤、线形变化和结构响应，研究如何据此安排复测、确定维修优先级。'),
   [t('Autonomous inspection and condition-based maintenance','自主巡检与多源感知驱动的状态维修'),['0-0','0-1','0-2','0-3']]],
  [t('Where would high-speed maglev offer a meaningful advantage over existing rail and air services? My project, supported by the <strong>NSFC Young Scientists Fund (Category C)</strong>, starts with the passenger’s entire journey. It examines how ride quality affects mode choice, how demand develops after a new line opens and how operators can adjust service as passengers respond.',
  '一条已有高铁和民航服务的走廊，在什么条件下适合引入高速磁浮？我主持的<strong>国家自然科学基金青年科学基金项目（C类）</strong>从旅客的门到门出行体验出发，研究高速运行带来的时间收益与乘坐感受如何影响选择，进而推演开通后的客流变化，为线路定位、班次安排和票价制定提供依据。'),
   [t('From passenger preferences to corridor operations','从旅客出行效用到走廊运输组织'),['1-0','1-1','1-2']]],
  [t('Two drivers caught in the same queue may have very different options. One can change routes, while the other has to reach a destination at a fixed time. I use vehicle trajectories, service records and charging data to estimate when people can change how they travel and where the alternatives fall short. The findings inform route guidance, transit service design and the timing and location of charging for electric fleets.',
  '面对同一段拥堵，有人可以换路，有人受上班时间或配送任务约束，几乎没有调整余地。我利用连续车辆轨迹、公交运营和充电记录，识别哪些出行有条件改变路径或时段，哪些地区缺少合适的替代服务。由此研究如何针对不同人群和时段提供路径引导、调整公交供给，并协调城市配送与车辆充电。'),
   [t('Route choice and daily travel','路径选择与日常出行'),[2,7,0,4,10,5]],
   [t('Public transport and accessibility','公共交通与可达性'),[9,12,13]],
   [t('Vehicle use, freight and electrification','车辆使用、城市货运与交通电动化'),[1,3,11]]]
 ];
 return '<h1>'+t('Research','研究方向')+'</h1><nav class="research-nav">'+topics.map(([id,name,color])=>'<a style="--accent:'+color+'" href="#research/'+id+'">'+loc(name)+'</a>').join('')+'</nav>'+
 sections.map(([para,...rows],i)=>'<section class="topic" id="'+topics[i][0]+'" style="--accent:'+topics[i][2]+'"><h2>'+loc(topics[i][1])+'</h2><p>'+para+'</p>'+rows.map(([label,ids])=>'<h3>'+label+'</h3>'+cards(ids)).join('')+'</section>').join('');
}
// In each topic, order by 2025 JIF (2026 JCR). Keep unverified values at the end.
const groups=[
 [['Travel behavior and route choice','出行行为与路径选择'],[2,10,0,7,4,5]],
 [['Urban freight and electrification','城市货运与交通电动化'],[11,3,1]],
 [['Public transport and accessibility','公共交通与可达性'],[8,6,9,13,12]]
];
function publication(i){
 const [year,,title,authors,venue,number,,summary]=papers[i];
 const names=esc(loc(authors)).replace(/Deng, J\.|邓吉浩/,'<b>$&</b>')+(i===1?t(' · Co-first author',' · 共同第一作者'):'');
 return '<article class="publication">'+thumb('p'+i)+'<div class="entry"><div class="pubmeta">'+year+' · '+loc(venue)+'</div><h3>'+ext(doi(i),esc(loc(title)))+'</h3><p>'+names+'</p>'+(summary?'<p>'+loc(summary)+'</p>':'')+'<div class="pubActions">'+ext(doi(i),'DOI '+number)+'</div></div></article>';
}
function publications(){
 return '<div class="list"><h1>'+t('Selected journal articles','代表性期刊论文')+'</h1>'+groups.map(([title,ids],k)=>'<section class="pubgroup" style="--accent:'+topics[k][2]+'"><h2>'+loc(title)+'</h2>'+ids.map(publication).join('')+'</section>').join('')+'<p>'+ext(scholar,t('Full publication record on Google Scholar','在谷歌学术查看完整论文列表'))+'</p></div>';
}
function timeline(rows){
 return rows.map(([date,title,detail,note])=>'<div class="record"><time>'+loc(date).replace(/ –$/,t(' – present',' 至今'))+'</time><div><b>'+loc(title)+'</b>'+(detail?'<div>'+loc(detail)+'</div>':'')+(note?'<small>'+loc(note)+'</small>':'')+'</div></div>').join('');
}
const grantPage=()=>'<h1>'+t('Grants','科研项目')+'</h1><h2>'+t('Principal investigator','主持项目')+'</h2>'+timeline(grants.slice(0,3))+'<h2>'+t('Collaborative projects','参与项目')+'</h2>'+timeline(grants.slice(3));
const awardPage=()=>'<h1>'+t('Awards and honors','荣誉奖励')+'</h1>'+timeline(awards);
const labSite='https://magway.tongji.edu.cn/';
function labPhoto(){
 return ext(labSite,'<img src="'+asset('magway-group.jpg')+'" width="1920" height="680" alt="'+t('Members of the group waving from a lakeside terrace','课题组成员在湖畔平台上挥手')+'">','lab-photo')+
  '<figcaption class="lab-caption"><b>MagWay Lab</b><span>'+t('Group photo','课题组合影')+'</span></figcaption>';
}
function team(){
 const link=(path,en,zh)=>ext(labSite+path,t(en,zh));
 const group=link('','Maglev Guideway Technology and Intelligent Maintenance Research Group','磁浮轨道技术及智能运维课题组');
 const center=ext('https://nmtc.tongji.edu.cn/',t('National Maglev Transportation Engineering Research and Development Center','国家磁浮交通工程技术研究中心'));
 const ye=t('Dr. ','')+link('info/1003/1064.htm','Feng Ye','叶丰')+t('','博士');
 const zeng=t('Dr. ','')+link('info/1003/1065.htm','Guofeng Zeng','曾国锋')+t('','博士');
 const summary=t('I conduct research and teach as a member of the '+group+' at Tongji University. I also supervise undergraduate and graduate research within the group.',
 '我在同济大学'+group+'开展科研和教学工作，并指导本科生和研究生参与课题研究。');
 const history=t('Our group was founded during construction of the Shanghai Maglev Demonstration Line. We study maglev infrastructure at the '+center+' and the State Key Laboratory of High-Speed Maglev Transportation Technology. For over two decades, our faculty and engineers have worked together on girder and switch design, vehicle–guideway dynamics and long-term monitoring of operating lines.',
 '课题组成立于上海高速磁浮示范线建设期间，依托'+center+'和高速磁浮运载技术全国重点实验室开展磁浮基础设施研究。二十多年来，团队的教师和工程师共同研制轨道梁与道岔，研究车轨相互作用，并持续跟踪运营线路的轨道状态。');
 const girder=t('In 2008, a full-scale guideway girder designed under the leadership of '+ye+' entered service on the fastest section of the Shanghai line. Engineers cast the functional sections and the girder as one concrete unit, replacing separate steel components and connectors.',
 '2008 年，'+ye+'主持研制的足尺整体轨道梁在上海示范线最高速度区段投入运营。研制团队将功能区与梁体整体浇筑，取代原复合梁的钢制功能件及连接件。');
 const survey=t(zeng+' led the development of equipment that measures guideway alignment from a train traveling at 430 km/h. Using 15 years of data from the Shanghai line, the group also derived irregularity spectra for the stator and guidance surfaces to assess how guideway quality changes over time.',
 zeng+'主持研制的设备可在列车以 430 km/h 运行时测量轨道线形。团队还利用上海示范线 15 年的实测数据，建立了定子面和导向面不平顺谱，用于评估轨道质量及其变化。');
 return '<div class="lab-head"><h1>'+t('Research Team','研究团队')+'</h1>'+ext(labSite,t('Group website','课题组官网')+' <span aria-hidden="true">↗</span>')+'</div>'+
 '<figure class="lab-window">'+labPhoto()+'</figure>'+
 '<div class="lab-intro"><p>'+summary+'</p><p>'+history+'</p></div>'+
 '<section class="lab-work"><h2>'+t('From engineering development to in-service inspection','从工程研制到运维检测')+'</h2><div class="lab-pair">'+
 '<figure><img loading="lazy" src="'+asset('magway-guideways.jpg')+'" width="1786" height="1140" alt="'+t('Elevated maglev guideway, train and test track','磁浮高架线路、列车与试验轨道')+'"><figcaption>'+t('Photos courtesy of ','图片来源 · ')+t('MagWay Lab, Tongji University','同济大学磁浮轨道技术及智能运维课题组')+'</figcaption></figure>'+
 '<div><h3>'+t('A new girder for the Shanghai line','上海示范线上的整体轨道梁')+'</h3><p>'+girder+'</p><h3>'+t('Measuring alignment from a moving train','高速运行中的轨道线形检测')+'</h3><p>'+survey+'</p></div></div></section>'+
 '<div class="lab-links">'+[link('jstd.htm','Faculty and engineers','教师与工程师'),link('cgzs/jjxm.htm','Funded projects','基金项目'),link('cgzs/lwjzz.htm','Publications','论文与著作'),link('cgzs/hjcg.htm','Group awards','团队获奖成果')].join('')+'</div>';
}
function opportunities(){
 const grad='https://tjjt.tongji.edu.cn/jxpy1/';
 const topicsForStudents=[
  ['maintenance',['Guideway inspection','轨道智能运维'],['How would you tell a corroded bolt from a shadow? Start with a set of inspection images, test your method under different lighting conditions and check the difficult cases against field observations.','怎样区分螺栓锈蚀和阴影？可以从一组巡检影像入手，比较不同光照下的识别结果，再回到试验线核对最容易误判的样本。']],
  ['planning',['Maglev planning','磁浮交通规划'],['If a faster train leaves from a more distant station, who would still take it? Design a choice experiment and test how access time, fares and comfort change the answer.','如果列车更快，但车站更远，哪些旅客仍会选择磁浮？可以设计一次出行选择实验，考察接驳时间、票价和舒适度如何改变答案。']],
  ['behavior',['Travel demand','出行需求调控'],['Why might a driver change routes on the way home but rarely on the way to work? Compare repeated trips and test whether road conditions or time constraints help explain the difference.','为什么有人下班经常换路，上班却总走同一条路？可以对照同一辆车的多次出行，检验路况和时间约束各自能解释多少差异。']]
 ];
 const questions=topicsForStudents.map(([id,label,question])=>'<div class="question"><h3><a href="#research/'+id+'">'+loc(label)+' ↗</a></h3><p>'+loc(question)+'</p></div>').join('');
 return '<section class="admit"><h1>'+t('Student Admissions','招生信息')+'</h1>'+
 t('<p>I welcome inquiries from prospective <strong>Ph.D. and master’s students</strong> and from <strong>undergraduates</strong> interested in research or a thesis at Tongji University. If a question has stayed with you after a course, a field visit or a project, I would like to hear about it.</p>',
 '<p>欢迎有意攻读<strong>博士、硕士学位</strong>的同学，以及希望参与<strong>本科科研或毕业设计</strong>的同学与我联系。一次课程实验、一次现场参观，甚至每天上下班的经历，都可能让你产生一个想追究下去的问题。我很愿意从这个问题开始，和你讨论适合的研究课题。</p>')+
 '<h2>'+t('Three questions you could start with','可以从哪些问题入手？')+'</h2><div class="questions">'+questions+'</div>'+
 t('<h2>What I look for</h2><p>I value curiosity, sound quantitative reasoning and the willingness to explain why a result surprised you. You might bring experience in transportation, civil engineering or surveying, in automation, computer science or AI, or in mathematics, statistics or data science. A project in which you collected a careful set of measurements or tracked down a modeling error can tell me a great deal about how you work.</p>'+
 '<h2>How we would work together</h2><p>We would choose a question that fits your interests and the data or equipment available. We would read the key papers together, work through the first experiment and review results that challenge our expectations. I also help students develop their arguments and revise their writing in English.</p>'+
 '<ul><li><strong>Ph.D. students</strong> develop a connected set of studies around a question they want to pursue independently.</li><li><strong>Master’s students</strong> take a specific engineering or planning problem from measurement and modeling through validation.</li><li><strong>Undergraduates</strong> can begin with a small, testable task such as checking image labels, piloting a survey or reproducing a published result.</li></ul>',
 '<h2>我看重什么？</h2><p>我更想了解你对什么问题好奇、怎样分析问题，以及遇到意外结果时会如何查找原因。欢迎交通运输、土木、测绘、自动化、计算机、人工智能、数学、统计和数据科学等专业的同学。一次认真设计的测量、一次追查模型误差的经历，都能让我了解你的思考方式。</p>'+
 '<h2>进组后怎样开展研究？</h2><p>我们会结合你的兴趣、可用数据和实验条件确定选题，一起读关键文献、推敲第一个实验，讨论与预期相反的结果。写作阶段，我会和你一起梳理论证思路，逐段修改英文论文。</p>'+
 '<ul><li><strong>博士生</strong>可以围绕一个值得长期研究的问题，逐步开展相互关联的几项研究，独立设计实验并检验自己的解释。</li><li><strong>硕士生</strong>可以从一项具体的工程或规划需求入手，完成从数据采集、建模到验证的全过程。</li><li><strong>本科生</strong>可以从核查一组图像标注、开展一次问卷预调查或复现一篇论文的核心结果做起，再逐步发展为科研项目或毕业设计。</li></ul>')+
 '<h2>'+t('How to get in touch','怎样联系我？')+'</h2><p><a class="mail" href="mailto:'+email+'">'+email+'</a></p>'+
 t('<p>In your subject line, include the degree or project, your name and your research interest. For example, <strong>Master’s inquiry · Lin Chen · Maglev inspection</strong>.</p><p>Please include your intended start date, a question you would like to explore and a brief account of something you have tried. For graduate inquiries, please attach a CV and transcript. You are welcome to include a project report, a code sample or a figure you made.</p><p>For application requirements, deadlines and formal procedures, consult the college notices below.</p>',
 '<p>邮件主题建议写明申请类型、姓名和感兴趣的方向，例如<strong>「硕士申请｜陈林｜磁浮轨道检测」</strong>。</p><p>正文请简要介绍计划入学或参与项目的时间、想研究的问题，以及自己做过的一次尝试。申请研究生的同学请附个人简历和成绩单。也欢迎附上一份课程报告、一段代码或一张自己绘制的研究图。</p><p>招生条件、申请时间和正式流程请查阅同济大学交通学院的最新通知。</p>')+
 '<p class="adlinks">'+ext(grad+'bsspy1/zsxx.htm',t('Doctoral admissions ↗','博士研究生招生 ↗'))+ext(grad+'ssspy1/zsxx.htm',t('Master’s admissions ↗','硕士研究生招生 ↗'))+ext('https://tongji.teacher.360eol.com/teacherBasic/preview?teacherId=37455',t('Supervisor profile ↗','研究生导师主页 ↗'))+'</p></section>';
}
const sitemap=()=>'<h1>'+t('Sitemap','网站地图')+'</h1><div class="sitemap"><a href="#home">'+t('Home','首页')+'</a>'+menu('')+'</div>';
const pages={home,research,team,publications,grants:grantPage,awards:awardPage,opportunities,sitemap};
function authorGraph(){
 const counts=new Map(),edges=new Map();
 for(const paper of papers){
  const people=[paper[3]].flat()[0].match(/[A-Z][a-z]+, (?:[A-Z]\. ?)+/g).map(x=>x.trim());
  people.sort().forEach((a,i)=>{
   counts.set(a,(counts.get(a)||0)+1);
   for(const b of people.slice(0,i)){
    const key=b+'|'+a;
    edges.set(key,(edges.get(key)||0)+1);
   }
  });
 }
 return {counts,edges};
}
function network(){
 const {counts,edges}=authorGraph(), box=document.querySelector('.net');
 const names=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a));
 const labels={'Deng, J.':'Jihao Deng','Chen, X.':'Xiaohong Chen','Yuan, Q.':'Quan Yuan','Bachmann, C.':'Chris Bachmann','Li, T.':'Tianhao Li','Yang, Z.':'Zhiwei Yang','Liu, B.':'Baoze Liu','Cui, Y.':'Yiqing Cui','Chen, P.':'Peng Chen'};
 const compact=box.offsetWidth<650,w=Math.max(box.offsetWidth,350),h=box.offsetHeight;
 const places=names.map((name,i)=>{
  const inner=i<=6, a=inner?(i-1)*Math.PI/3+.4:(i-7)*2*Math.PI/(names.length-7)-.16;
  return {x:w/2+(i?Math.cos(a)*(w/2-(compact?27:81))*(inner?.49:1):0),y:h/2+(i?Math.sin(a)*(h/2-28)*(inner?.53:1):0),r:(4+Math.sqrt(counts.get(name))*3.6)*(compact?.8:1)};
 });
 const lines=[...edges].map(([key,count])=>{
  const [a,b]=key.split('|').map(n=>names.indexOf(n)),p=places[a],q=places[b];
  return '<line data-a="'+a+'" data-b="'+b+'" x1="'+p.x+'" y1="'+p.y+'" x2="'+q.x+'" y2="'+q.y+'" stroke="#7597af" stroke-width="'+(.6+Math.sqrt(count)*.53)+'" opacity=".38"/>';
 }).join('');
 const dots=places.map(({x,y,r},i)=>{
  const k=names[i],color=i===0?'#142f50':counts.get(k)>3?'#a65833':counts.get(k)>1?'#187979':'#4787b6';
  const label=labels[k]||k;
  return '<g class="node" data-idx="'+i+'" transform="translate('+x+' '+y+')" tabindex="0" aria-label="'+label+', '+counts.get(k)+'"><circle r="'+r+'" fill="'+color+'" stroke="white" stroke-width="1.6"/>'+(!compact||i===0?'<text text-anchor="middle" y="'+(r+13)+'" font-size="'+(i===0?14:12)+'" font-weight="'+(i===0?700:500)+'" stroke="white" stroke-width="3" paint-order="stroke" fill="#2b4860">'+label+'</text>':'')+'</g>';
 }).join('');
 box.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" aria-label="'+t('Co-authorship network','合作者网络')+'"><g>'+lines+dots+'</g></svg><div class="tip" hidden></div>';
 const svg=box.firstChild,layer=svg.firstChild,tip=box.lastChild;
 let drag=null,scale=1,dx=0,dy=0;
 const move=()=>layer.setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')');
 function highlight(g){
  const i=g.dataset.idx,name=names[i],num=counts.get(name);
  tip.hidden=false;
  tip.textContent=(labels[name]||name)+' · '+num+t(num===1?' paper':' papers',' 篇');
  const r=g.querySelector('circle').getBoundingClientRect(), b=box.getBoundingClientRect();
  tip.style.left=Math.min(b.width-tip.offsetWidth,Math.max(0,r.x-b.x+r.width/2-tip.offsetWidth/2))+'px';
  tip.style.top=Math.max(0,r.y-b.y-tip.offsetHeight-3)+'px';
  for(const line of layer.querySelectorAll('line'))line.setAttribute('opacity',[line.dataset.a,line.dataset.b].includes(i)?'.94':'.08');
 }
 function clear(){
  tip.hidden=true;
  for(const line of layer.querySelectorAll('line'))line.setAttribute('opacity','.38');
 }
 for(const g of layer.querySelectorAll('.node')){
  g.onpointerenter=g.onfocus=()=>highlight(g);
  g.onpointerleave=g.onblur=clear;
 }
 svg.onpointerdown=e=>{
  const g=e.target.closest('.node');
  drag={g,x:e.clientX,y:e.clientY};
  svg.setPointerCapture(e.pointerId);
  if(g)highlight(g);
 };
 svg.onpointermove=e=>{
  if(!drag)return;
  const a=(e.clientX-drag.x)*w/svg.clientWidth,b=(e.clientY-drag.y)*w/svg.clientWidth;
  drag.x=e.clientX;drag.y=e.clientY;
  if(!drag.g){dx+=a;dy+=b;move();return}
  const i=drag.g.dataset.idx,p=places[i];p.x+=a/scale;p.y+=b/scale;
  drag.g.setAttribute('transform','translate('+p.x+' '+p.y+')');
  for(const line of layer.querySelectorAll('line')){
   const j=line.dataset.a===i?1:line.dataset.b===i?2:0;
   if(j){line.setAttribute('x'+j,p.x);line.setAttribute('y'+j,p.y)}
  }
  highlight(drag.g);
 };
 svg.onpointerup=svg.onpointercancel=()=>{drag=null;clear()};
 svg.onwheel=e=>{
  if(!e.ctrlKey&&!e.metaKey)return;
  e.preventDefault();
  const next=Math.min(3,Math.max(.65,scale*Math.exp(-e.deltaY/250)));
  dx=e.offsetX-(e.offsetX-dx)*next/scale;dy=e.offsetY-(e.offsetY-dy)*next/scale;
  scale=next;move();clear();
 };
 svg.ondblclick=()=>{dx=dy=0;scale=1;move()};
}
function start(){
 const $=s=>document.querySelector(s), main=$('main'),dialog=$('dialog'),nav=$('#nav'),aside=$('aside');
 try{cn=localStorage.getItem('jihaoLanguage')==='zh'}catch{}
 const compact=matchMedia('(max-width:925px)'), narrow=matchMedia('screen and (max-width:730px)');
 const placeMap=()=>{(compact.matches?main:aside).append($('.visit-slot'))};
 compact.addEventListener('change',placeMap);
 let selected=0;
 function layoutOverview(){
  const box=$('.overview');
  if(!box)return;
  const panels=[...box.querySelectorAll('section')];
  box.querySelector('.overview-tabs')?.remove();
  for(const panel of panels){
   for(const attr of ['hidden','role','aria-labelledby','tabindex'])panel.removeAttribute(attr);
  }
  if(!narrow.matches)return;
  const bar=document.createElement('div');
  bar.className='overview-tabs';
  bar.setAttribute('role','tablist');
  bar.setAttribute('aria-label',t('Research overview','研究概览'));
  bar.innerHTML=panels.map((panel,i)=>'<button type="button" role="tab" id="area-'+i+'" aria-controls="panel-'+i+'">'+plates[i]+'<span>'+loc(overview[i][0])+'</span></button>').join('');
  box.prepend(bar);
  const tabs=[...bar.children];
  function select(i){
   selected=i;
   tabs.forEach((tab,j)=>{
    tab.setAttribute('aria-selected',String(i===j));
    tab.tabIndex=i===j?0:-1;
    panels[j].hidden=i!==j;
   });
  }
  panels.forEach((panel,i)=>{
   panel.id='panel-'+i;
   panel.setAttribute('role','tabpanel');
   panel.setAttribute('aria-labelledby',tabs[i].id);
   panel.tabIndex=0;
   tabs[i].onclick=()=>select(i);
   tabs[i].onkeydown=e=>{
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
    if(next===undefined)return;
    e.preventDefault();select(next);tabs[next].focus();
   };
  });
  select(selected);
 }
 narrow.addEventListener('change',layoutOverview);
 const top=()=>window.scrollTo({top:0,behavior:'instant'});
 const toggle=(el,button,on)=>{el.classList.toggle('open',on);button.setAttribute('aria-expanded',String(on))};
 const go=anchor=>{
  for(const link of document.querySelectorAll('.research-nav a')){
   if(link.hash==='#research/'+anchor)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  }
  if(anchor&&topics.some(topic=>topic[0]===anchor)&&$('#'+anchor)){
   const block=$('#'+anchor);
   window.scrollTo({top:block.getBoundingClientRect().top+window.scrollY-$('.research-nav').offsetHeight-12,behavior:'instant'});
  }else top();
 };
 function render(){
  const [route,anchor]=location.hash.slice(1).split('/');
  const page=Object.hasOwn(pages,route)?route:'home';
  if(dialog.open)dialog.close();
  document.documentElement.lang=t('en','zh-Hans');
  document.title=(modules[page]?loc(modules[page])+' · ':'')+brand()+' · '+t('Tongji University','同济大学');
  $('#brand').textContent=brand();
  nav.innerHTML=menu(page);
  toggle(nav,$('#menu'),false);
  for(const button of document.querySelectorAll('[data-lang]'))button.setAttribute('aria-pressed',String(button.dataset.lang===t('en','zh')));
  $('#menu').ariaLabel=t('Menu','菜单');$('#topBtn').ariaLabel=t('Back to top','返回顶部');$('dialog button').ariaLabel=t('Close','关闭');
  aside.classList.remove('open');aside.innerHTML=side();
  $('footer .container').innerHTML=foot();
  main.innerHTML=pages[page]();
  placeMap();
  if(page==='home'){layoutOverview();network()}
  go(anchor);
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('button'),anchor=e.target.closest('a');
  if(button===$('#menu')){toggle(nav,button,!nav.classList.contains('open'));return}
  toggle(nav,$('#menu'),false);
  if(button===$('.follow')){toggle(aside,button,!aside.classList.contains('open'));return}
  toggle(aside,$('.follow'),false);
  if(anchor&&anchor.hash===location.hash&&anchor.getAttribute('href').startsWith('#')){e.preventDefault();go(location.hash.split('/')[1])}
  if(e.target===dialog)dialog.close();
  if(!button)return;
  const {lang,zoom}=button.dataset;
  if(lang&&lang!==t('en','zh')){
   cn=lang==='zh';
   try{localStorage.setItem('jihaoLanguage',lang)}catch{}
   render();
  }
  if(button.classList.contains('gallery')){
   button.setAttribute('aria-pressed',String(button.classList.toggle('large')));
   $('#picture').scrollTo(0,0);
  }
  if(button.classList.contains('reach')){
   $('#picture').innerHTML=globe(true);
   $('#caption').textContent=t('Visitor map','访客地图');
   dialog.showModal();
   $('#picture').scrollTo(0,0);
  }
  if(zoom){
   const [files,caption,credit]=figure(zoom);
   $('#picture').innerHTML='<button class="gallery" type="button" aria-label="'+t('Toggle full size','切换原图大小')+'" aria-pressed="false">'+images(files,caption,'eager')+'</button>';
   $('#picture').scrollTo(0,0);
   $('#caption').innerHTML=caption+'<small>'+credit+'</small>';
   dialog.showModal();
  }
  if(button.id==='topBtn')top();
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){toggle(nav,$('#menu'),false);toggle(aside,$('.follow'),false)}
 });
 dialog.onclose=()=>$('#picture').replaceChildren();
 window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true})});
 window.addEventListener('scroll',()=>{$('#topBtn').hidden=window.scrollY<400},{passive:true});
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if($('.net'))network()}).observe(main);
 render();
 loadVisits();
}
if(typeof document!=='undefined')start();
