/* =====================================================================
   library.js  —  Research Library

   NAYA PAPER JODNE KA TAREEKA:
   1) Paper ki PDF file "pdfs" folder mein rakhiye  (jaise pdfs/mera-paper.pdf)
   2) Neeche RAW_PAPERS list mein ek nayi line jodiye (comma lagana na bhoolein):
        ['Subject', `Paper ka title`, 'Student ka naam', 'pdfs/mera-paper.pdf'],
   Subject ke filter apne aap ban jate hain, kuch aur karna nahi.

   Optional: kisi paper ke liye year / grade / abstract dena ho toh
   line ke end mein ek object jod dijiye:
        ['Economics', `Title`, 'Naam', 'pdfs/x.pdf', { year:2026, grade:'Grade 12', abstract:'2-3 line summary' }],
   (file khali '' chhodein to "PDF coming soon" dikhega)
   ===================================================================== */
const RAW_PAPERS = [
    ['Economics', `How elastic is demand for cinema tickets in India post-OTT boom? A study of PVR-INOX pricing strategy.`, 'Siddhant Thakur', 'pdfs/Research Paper By Siddhant Thakur.pdf'],
    ['Economics', `How does cognitive dissonance explain why consumers justify expensive purchases after the fact (post-purchase rationalization), and what does this mean for return-policy design?`, 'Aanya Vora', 'pdfs/Research Paper By Aanya Vora.pdf'],
    ['Economics', `Stage Versus Stream: A Comparative Analysis of Cost Structures in Live Theatre and Digital Streaming, and the Implications for the Long-Run Survival of the Performing Arts in Urban India`, 'Aarav Garg', 'pdfs/Research Paper By Aarav Garg.pdf'],
    ['Economics', `How Do Emotional Branding Strategies Influence Long-Term Memory Encoding of Brand Information?`, 'Suhana Ohri', 'pdfs/Research Paper By Suhana Ohri (1).pdf'],
    ['Economics', `To What Extent Do Parasocial Relationships with Influencers Shape Purchase Decisions, Voting Preferences, and Lifestyle Aspirations among Young Indian Adults?`, 'Nayantara Karthikeyan', 'pdfs/Research Paper By Nayantara Karthikeyan.pdf'],
    ['Economics', `Should India’s Gig and Platform Workers Be Brought Under Minimum Wage and Social Security Law? Frmalisation, Flexibility, and the Future of Platform Work `, 'Saima Malhotra', 'pdfs/Research Paper By Saima Malhotra.pdf'],
    ['Economics', `Why Do Human Tissues Differ in Regenerative Capacity? A Critical Synthesis of Single-Factor and Multifactorial Explanations`, 'Kapishnu P K', 'pdfs/Research Paper By Kapishnu P K..pdf'],
    ['Economics', `Using Trade Theory to Evaluate Whether India's Protection of Agriculture Is Economically Rational or Politically Captured:Should a Country Ever Sacrifice Farmer Protections for Market Access?`, 'Aditi Upadhyay', 'pdfs/Research Paper By Aditi Upadhyay.pdf'],
    ['Economics', `To what extent has the surge in retail SIP inflows (up from under ₹4,000 crore/month in FY17 to over ₹28,000 crore/month in FY26) influenced Indian equity market volatility and valuation multiples, and does this constitute a new form of "sticky" domestic liquidity that insulates markets from FII outflows?`, 'Vidhi Himatsingka', 'pdfs/Research Paper By Vidhi Himatsingka.pdf'],
    ['Economics', `To what extent does civic education strengthen democratic participation and economic confidence among underserved youth in developing economies, with reference to India?`, 'Agastya Chamaria', 'pdfs/Research Paper By Agastya Chamaria.pdf'],
    ['Economics', `How has quick-commerce fashion delivery affected return rates and inventory carrying costs at Indian omnichannel retailers?`, 'Rohan Kohli', 'pdfs/Research Paper By Rohan Kohli.pdf'],
    ['Economics', `How do neuromuscular adaptations differ between trained dancers/athletes and sedentary individuals, and what does this suggest about brain-body feedback loop?`, 'Adya Dogra', 'pdfs/Research Paper By Adya Dogra.pdf'],
    ['Economics', `Finding the Optimal Green Monster Height Using Vector Trajectories and Differentiation`, 'Advay Vasudevan', 'pdfs/Research Paper By Advay Vasudevan.pdf'],
    ['Economics', `To what extent is there a correlation between the growth of gig-economy employment and urban youth unemployment trends in India`, 'Prayaan Kapoor', 'pdfs/Research Paper By Prayaan Kapoor.pdf'],
    ['Economics', `Do AI-adopting IT firms and GCCs gain market share and expand faster than non-adopters, and what does that imply for sector-wide labor demand?`, 'Sanchi Singla', 'pdfs/Research Paper By Sanchi Singla.pdf'],
    ['Economics', `The Effect of Pre-Exercise Carbohydrate Intake on Endurance Performance in Adolescent Athletes: A Review of Physiological`, 'Nimisha Philo John', 'pdfs/Research Paper By Nimisha Philo John.pdf'],
    ['Economics', `To What Extent Does Algorithmic Trading Amplify Volatility in Emerging Markets Like India Compared to Developed Markets Like the US?`, 'Abhyudday Agarwal', 'pdfs/Research Paper By Abhyudday Agarwal.pdf'],
    ['Economics', `Particulate Accumulation On Photovoltaic Modules: Climatic Determinants Of Efficiency Loss And The Comparative Energy-Payback Of Cleaning And Coating Technologies`, 'Gaurav Rathi', 'pdfs/Research Paper By Gaurav Rathi.pdf'],
    ['Economics', `Is the wave-particle duality of electrons the single most important quantum principle underpinning modern semiconductor technology?`, 'Harsh Sobti', 'pdfs/Research Paper By Harsh Sobti.pdf'],
    ['Economics', `To what extent has Indias National Rural Livelihoods Mission (NRLM) improved rural incomes and womens economic empowerment compared with similar programs in other South east Asian countries and what polices can the government initiate now to ensure a more equitable growth patten to support the vision of Viksit Bharat 2047?`, 'Anisha Chopra Bhandari', 'pdfs/Research Paper By Anisha Chopra Bhandari.pdf'],
    ['Economics', `Examine the Relationship Between Gender Inequality and GDP Per Capita Growth, and Evaluate the Role of Microfinance in Bridging this Gap.`, 'Samvit Saurabh Tapdiya', 'pdfs/Research Paper By Samvit Saurabh Tapdiya.pdf'],
    ['Economics', `To what extent and over what time horizon do stock prices adjust to new information released through corporate earnings announcements, and what does this adjustment reveal about the level of informational efficiency in the stock market?`, 'Soham Kalra', 'pdfs/Research Paper By Soham Kalra.pdf'],
    ['Economics', `How Does the Rotation Curve of a Spiral Galaxy Deviate from Keplerian Predictions, and What Does This Imply About the Distribution of Dark Matter?`, 'Agastya Nambiar', 'pdfs/Research Paper By Agastya Nambiar.pdf'],
    ['Economics', `To what extent does vertical integration in the jewellery supply chain reduce transaction costs and how it affects the pricing and profitability for Indian jewellery manufacturers?`, 'Arhaan Shah', 'pdfs/Research Paper By Arhaan Shah.pdf'],
    ['Environmental Science', `The Magellanic Stream As A Laboratory For Gas Stripping And Dark Matter Halo Evolution In Dwarf Irregular Galaxies`, 'Reyansh Ray Das', 'pdfs/Research Paper By Reyansh Ray Das.pdf'],
    ['Economics', `To what extent does groundwater depletion in Indias agricultural sector represent a market failure, and how can pricing mechanisms correct it?`, 'Vedant Agarwal', 'pdfs/Research Paper By Vedant Agarwal.pdf'],
    ['Environmental Science', `Tracing the Historical Trajectory of Land Reclamation in Mumbai and Its Progressive Alteration of the Koli Communitys Legal and Economic Relationship to Coastal Land`, 'Naasha Mahadevia', 'pdfs/Research Paper By Naasha Mahadevia.pdf'],
    ['Behavioral Economics', `The Psychological Basis of Mental Accounting and Its Effect on Household Savings Behaviour in India`, 'Saina Mehra', 'pdfs/Research Paper By Saina Mehra.pdf'],
    ['Economics', `To what extent does Indias quick commerce model reflect structural economic conditions rather than consumer preference, and what does this suggest about its replicability in developed markets?`, 'Armaan Shiv Malhotra', 'pdfs/Research Paper By Armaan Shiv Malhotra.pdf'],
    ['Economics', `Do Remittances from Urban Informal Sector Migrants Reduce Rural Poverty More Effectively than Direct Government Transfers? Evidence from India`, 'Krishay Shreeram', 'pdfs/Research Paper By Krishay Shreeram.pdf'],
    ['Economics', `How Does Formalization of Informal Artisan Economies under ODOP Affect Wage Structures and Labour Migration?`, 'Aryaman Jain', 'pdfs/Research Paper By Aryaman Jain.pdf'],
    ['Behavioral Economics', `To what extent does herd behaviour among retail investors on platforms like Zerodha and Groww contribute to stock market volatility in India?`, 'Hiresh Duggar', 'pdfs/Research Paper by Hiresh Duggar.pdf'],
    ['Technology', `To What Extent Can AI Tools Accurately Diagnose Common Diseases in Low-Resource Settings Like Rural India, and What Biological or Technical Factors Limit Their Effectiveness?`, 'Anaya Shah', 'pdfs/Research Paper By Anaya Shah.pdf'],
    ['Economics', `When the RBI cuts rates, is it responding to economic fundamentals or fiscal pressure from the government to reduce borrowing costs? Who is really driving monetary policy in India?`, 'Reyansh Dhingra', 'pdfs/Research Paper By Reyansh Dhingra.pdf'],
    ['Behavioral Economics', `To What Extent Does Intrinsic Versus Extrinsic Motivation Predict Long-Term Athletic Performance in Adolescent Athletes?`, 'Nitya Jimmy Mahtani', 'pdfs/Research Paper By Nitya Jimmy Mahtani.pdf'],
    ['Behavioral Economics', `Does brand storytelling have a stronger psychological impact on consumer loyalty than product quality in the Indian FMCG sector?`, 'Sumer Malhotra', 'pdfs/Research Paper By Sumer Malhotra.pdf'],
    ['Economics', `To what extent does Indias fertilizer subsidy policy achieve its stated goal of ensuring food security?`, 'Aarav Chokhani', 'pdfs/Research Paper By Aarav Chokhani.pdf'],
    ['Technology', `To What Extent Has the Adoption of AI and Automation Reduced Demand for Mid-Skill Labour in Service Industries?`, 'Krishang Shah', 'pdfs/Research Paper By Krishang Shah.pdf'],
    ['Behavioral Economics', `To what extent can color psychology influence consumer perceptions of product quality?`, 'Samairaa Gupta', 'pdfs/Research Paper By Samairaa Gupta.pdf'],
    ['Economics', `Does higher HDI strengthen the impact of government financial inclusion schemes on consumption behaviour?`, 'Sanya Sharma', 'pdfs/FINAL Research Paper of Sanya.pdf'],
    ['Finance', `To What Extent Do Deal Premiums in M&A Transactions Reflect Synergy Expectations Versus Managerial Hubris?`, 'Hastiv Sanghvi', 'pdfs/Research Paper By Hastiv Sanghvi.pdf'],
    ['Environmental Science', `How effective is Waste Management Policies in reducing environmental pollution?`, 'Siyona Munjal', 'pdfs/Research Paper By Siyona Munjal.pdf'],
    ['Finance', `How does mispricing vary across market capitalization and liquidity segments?`, 'Fateh Singh Kalha', 'pdfs/Research Paper By Fateh Singh Kalha.pdf'],
    ['Economics', `Does a Higher Basic Customs Duty on Gold Reduce Indias Current Account Deficit, or Does It Merely Shift the Deficits Form from Official Imports to Informal Channels?`, 'Ishaan Jain', 'pdfs/Research Paper By Ishaan Jain.pdf'],
    ['Technology', `How Has the Adoption of Machine Learning in Service Industries Influenced Labour Demand for Mid-Skill Workers?`, 'Bhavika Khanna', 'pdfs/Research Paper By Bhavika Khanna.pdf'],
    ['Behavioral Economics', `How does social media and influencer marketing shape consumer trust and purchasing decisions in the pet industry?`, 'Zara Noshir Mehta', 'pdfs/Research Paper By Zara Noshir Mehta.pdf'],
    ['Economics', `To what extent has digital financial inclusion contributed to reducing income inequality in developing economies, and through which economic channels has this effect occurred?`, 'Anusha Saluja', 'pdfs/Research Paper By Anusha Saluja.pdf'],
    ['Behavioral Economics', `Do influencer endorsements distort consumer perceptions of product quality relative to price?`, 'Yashica Jain', 'pdfs/Research Paper By Yashica Jain.pdf'],
    ['Education', `How effective are existing disability laws (such as the Rights of Persons with Disabilities Act, 2016 in India or the IDEA in the U.S.) in ensuring equitable educational opportunities for individuals with learning disabilities?`, 'Shivali Khaitan', 'pdfs/Research Paper By Shivali Khaitan.pdf'],
    ['Behavioral Economics', `How do behavioural economics–informed policy tools interact with institutional capacity to reduce implementation gaps in developing countries?`, 'Shanaya Anish Bafna', 'pdfs/Research Paper By Shanaya Anish Bafna.pdf'],
    ['Finance', `How do rising interest rates influence portfolio allocation between equities, bonds, and alternative assets?`, 'Arjan Shah', 'pdfs/Research Paper By Arjan Shah.pdf'],
    ['Finance', `To What Extent Do Microfinance Programs Improve the Entrepreneurial Success of Rural Women? Evidence from Credit Access, Financial Literacy, Training, and Mentorship Across Socio-Economic and Cultural Contexts`, 'Advika Gupta', 'pdfs/Research Paper By Advika Gupta.pdf'],
    ['Economics', `How effective are trade-related policy instruments (tariffs, subsidies,standards) in internalising environmental externalities?`, 'Naavya Seksaria', 'pdfs/Research Paper By Naavya Seksaria.pdf'],
    ['Behavioral Economics', `How does public trust in government institutions influence compliance with economic policies such as taxation or austerity measures?`, 'Dia Singhvi', 'pdfs/Research Paper By Dia Singhvi.pdf'],
    ['Technology', `How does the integration of AI into supply chain management affect resilience and risk mitigation in global businesses?`, 'Parth Agarwal', 'pdfs/Research Paper By Parth Agarwal.pdf'],
    ['Economics', `To what extent do consumption patterns among youth (aged 18–30) differ between India and the UK in terms of spending, priorities,saving behaviour, and discretionary expenditure?`, 'Rishi Razdan', 'pdfs/Research Paper By Rishi Razdan.pdf'],
    ['Economics', `How does price discrimination in digital markets affect consumer welfare and market efficiency?`, 'Yuvraj Agrawal', 'pdfs/Research Paper By Yuvraj Agrawal.pdf'],
    ['Finance', `To What Extent Has ESG Regulation Influenced Corporate Investment in Sustainable Projects?`, 'Abhiveer Gulati', 'pdfs/Research Paper By Abhiveer Gulati.pdf'],
    ['Technology', `To what extent do traditional counting statistics like points, assists etc. fail to capture a player’s contextual value in high-leverage (‘clutch’) situations across professional sports?`, 'Aarush Kote', 'pdfs/Research Paper By Aarush Kote.pdf'],
    ['Economics', `How has digital banking integration with e-commerce platforms influenced frequency and volume of online purchases?`, 'Aushnik Acharya', 'pdfs/Research Paper By Aushnik Acharya.pdf'],
    ['Economics', `How has the affordability of Parsi Baugs influenced patterns of community living, cultural preservation, and socio-economic diversity within the Parsi population of Mumbai?`, 'Zaha Irani', 'pdfs/Research Paper By Zaha Irani (1).pdf'],
    ['Economics', `The Workings of a Co-operative Bank and its Role in Real Estate Finance & Development — A Case Study on Zoroastrian Bank`, 'Zaha Irani', 'pdfs/Research Paper By Zaha Irani 2.pdf'],
    ['Economics', `How Does Minimal or ‘Silent’ Branding in Luxury Fashion Influence Consumer Perceptions of Exclusivity, and What Are the Economic Effects of This Strategy on Brand Equity?`, 'Zara Seth', 'pdfs/Research Paper By Zara Seth (5).pdf'],
    ['Economics', `Understanding the operations of steam boilers and making recommendations for optimizing them towards sustainability measures & waste reduction.`, 'Avnee Gehlot', 'pdfs/Research Project By Avnee Gehlot.pdf'],
    ['Economics', `Do sanitation subsidies crowd out intrinsic motivation for hygiene adoption, or do they act as behavioural catalysts?`, 'Ojal Bansal', 'pdfs/Research Paper By Ojal Bansal (1).pdf'],
    ['Economics', `To what extent has the adoption of UPI transformed consumer payment preferences compared to traditional cash and card transactions in India?`, 'Vivaan Sehgal', 'pdfs/Research Paper By Vivaan Sehgal.pdf'],
    ['Cinema Studies', `How Does Mobile Banking Contribute to Financial Inclusion in Emerging Economies?`, 'Aamanya Shah', 'pdfs/Research-Paper-By-Aamanya-Shah.pdf'],
    ['Economics', `Overview of Demographic Shifts and Aging Populations`, 'Aditya Agarwal', 'pdfs/Research-Paper-By-Aditya-Agarwal.pdf'],
    ['Finance', `The Impact of Growth in Housing Loan Disbursements with Improvement of India HDI Scores across 2012-2022`, 'Aizah Arora', 'pdfs/Research-Paper-By-Aizah-Arora.pdf'],
    ['Behavioral Economics', `What role do externalities play in the housing market, particularly in urban areas experiencing rapid growth or decline?`, 'Aryaveer Dhillon', 'pdfs/Research-Paper-By-Aryaveer-Dhillon.pdf'],
    ['Environmental Science', `What policies can governments implement to reduce wealth disparities?`, 'Kashish Jain', 'pdfs/Research-Paper-By-Kashish-Jain.pdf'],
    ['Technology', `How do variations in the Human Development Index (HDI) among BRICS countries correlate with differences in agricultural policies and farmer welfare?`, 'Palak Samani', 'pdfs/Research-Paper-By-Palak-Samani.pdf'],
    ['Education', `How do current trends in residential and commercial real estate prices in Mumbai compare to those in New York City, and what economic, social, and regulatory factors are influencing these trends in both metropolitan areas?`, 'Rajvir Sehgal', 'pdfs/Research-Paper-By-Rajvir-Sehgal.pdf'],
    ['Economics', `To what extent have financial inclusion policies benefited small-scale entrepreneurs and fostered local economic development?`, 'Tvisha Gupta', 'pdfs/Research-Paper-By-Tvisha-Gupta.pdf'],
    ['Economics', `How have India’s economic policies influenced its current unemployment situation, particularly in terms of skill development and workforce readiness?`, 'Virika Juneja', 'pdfs/Research-Paper-By-Virika-Juneja.pdf'],
    ['Economics', `How do different types of government policies (e.g., fiscal,monetary) affect economic growth rates?`, 'Aarav Baid', 'pdfs/Aarav-Baid-Research-Paper.pdf'],
    ['Economics', `How does price sensitivity vary among consumers in subscription services compared to traditional pay-per-product services?`, 'Aarav Himatsinghania', 'pdfs/Aarav-Himatsinghania-Research-Paper.pdf'],
    ['Economics', `In what ways are technological advancements, such as blockchain, transforming international trade and finance operations?`, 'Aarav Saraf', 'pdfs/Aarav-Saraf-Research-Paper.pdf'],
    ['Economics', `Investigate the strategies that emergent economies are employing to address the escalating prices that have resulted from global supply chain disruptions and central bank interventions.`, 'Aarna Kapoor', 'pdfs/Aarna-Kapoor-Research-Paper.pdf'],
    ['Economics', `How do smart logistics solutions facilitate the flow of trade in MENA countries, and what impact do they have on global supply chain efficiency? Case study with DP world`, 'Vihaan Poddar', 'pdfs/Research-Paper-Vihaan-Poddar.pdf'],
    ['Economics', `How effective is microfinance in reducing poverty in rural areas compared to urban settings?`, 'Ahana Kotibhaskar', 'pdfs/Ahana-Research-Paper.pdf'],
    ['Economics', `How has Russia demonstrated economic resilience in response to Western sanctions, and what role have BRICS cooperation, domestic market adaptation, and sectoral strategies played in mitigating their impact?`, 'Alex Kutsik', 'pdfs/Alex-Kutsik-Research-Paper.pdf'],
    ['Economics', `To what extent do ambiguous regulations and rules impede the economic benefits derived from adventure sports activities in small regional economies?`, 'Angad Brar', 'pdfs/Angad-Brar-Research-Paper.pdf'],
    ['Economics', `A Study on Social Mobility in India with focus on the QSR Industry`, 'Anindita Pandyan', 'pdfs/Anindita-Pandyan-Published-Paper.pdf'],
    ['Economics', `How do carbon taxes influence the behaviour of industries with high carbon emissions, and what are the broader economic impacts of such taxes?`, 'Arshia Dhingra', 'pdfs/Arshia-Dhingra-Research-Paper_67f8b6ca2d70b.pdf'],
    ['Economics', `What role does big data play in shaping investment strategies and portfolio management in the financial industry?`, 'Audarya Gupta', 'pdfs/Audarya-Gupta-Research-Paper_67f8c861b87a5.pdf'],
    ['Economics', `How does digital marketing influence consumer purchasing decisions?`, 'Avisha Saraf', 'pdfs/Avisha-Saraf-Research-paper_67f8cd20e3421.pdf'],
    ['Economics', `What is the correlation between disposable income growth in urban and rural areas and the increase in SIP investments?`, 'Dhruv Doshi', 'pdfs/Dhruv-Doshi-Research-Paper_67f8ce15ecf81.pdf'],
    ['Economics', `How have recent economic policies (e.g., GST, demonetization, Make in India) impacted investment portfolios in India?`, 'Anvi Singh', 'pdfs/Economic-Research-Paper-of-Anvi-Singh_67f8cf2419e0c.pdf'],
    ['Economics', `Explore the emergence of banking and financial institutions in ancient Greece, focusing on their role in economic development and commerce.`, 'Viraj Nath', 'pdfs/Economic-Research-Paper-Viraj-Nath_67f8cff4a0866.pdf'],
    ['Economics', `Mechanisms of Resistance to Monoclonal Antibody Therapies in Cancer: Molecular, Cellular, and Tumor Microenvironment Factors Contributing to Therapeutic Evasion`, 'Fia Inamdar', 'pdfs/Fia-Inamdar-Research-Paper_67f8d095ef13d.pdf'],
    ['Economics', `A research paper on Systematic Investment Plan`, 'Yash Somani', 'pdfs/Internship-Report-Yash-Somani_67f8d18c478e6.pdf'],
    ['Economics', `How do sponsorship and endorsement deals impact the revenue streams and brand equity of soccer clubs and players, and what are the key success factors in maximizing their value?`, 'Jeet Mukherjea', 'pdfs/Jeet-Mukherjea-research-paper_67ff88f5d9689.pdf'],
    ['Economics', `How do interest rate changes influence capital structure decisions among SMEs in the technology sector in the Indian economy?`, 'Krrish Somani', 'pdfs/Krrish-Somani-Research-Paper_67ff89e550d71.pdf'],
    ['Economics', `How do minimum wage laws impact employment levels in different industries?`, 'Meenakshi Modi', 'pdfs/Meenakshi-Modi-Research-paper_67ff8abfe50b1.pdf'],
    ['Economics', `What role do art galleries and auction houses play in determining the value of Indian art today?`, 'Nandini Jain', 'pdfs/Nandini-Jain-Reseach-Paper_67ff8bf706f41.pdf'],
    ['Economics', `What is the political impact of monetary policy transparency and central bank independence?`, 'Neil Jamb', 'pdfs/Neil-Jamb-Research-paper_67ff8d948ee80.pdf'],
    ['Economics', `How does FDI affect the development of the host country?`, 'Piyush Gupta', 'pdfs/Piyush-Gupta-Research-Paper-_6821db33ec78b.pdf'],
    ['Economics', `What constitutional challenges have been raised against electoral bonds, and what are the potential legal outcomes?`, 'Prisha Singhal', 'pdfs/Prisha-Singhal-Reseach-Paper-1-_6821de8134fb6.pdf'],
    ['Economics', `What role do small repeated behavioural cues play in forming long term habits?`, 'Paree Soni', 'pdfs/Psychology-Research-Paper-by-Paree-Soni-_6821e0b1d315f.pdf'],
    ['Economics', `How Can Stubble Burning in Punjab be transformed into an opportunity for generating green fuel, fostering employment, increasing rural income, and driving economic growth in India?`, 'Reianna Vallabh', 'pdfs/Reianna-Vallabh-Research-Paper-2_6821e122b8c8b.pdf'],
    ['Economics', `How does the implementation of European football clubs financial models and developmental leagues in India, influence our global competitiveness and fan engagement of Indian football clubs?`, 'Abhinav Vasudevan', 'pdfs/Reseach-Paper-Abhinav-Vasudevan_6821e25ea7fcb.pdf'],
    ['Economics', `How effective is microfinance in reducing poverty in rural areas compared to urban settings?`, 'Ahanna Kotibhaskar', 'pdfs/Research-Papeby-Ahanna-Kotibhaskar_6821e34576e02.pdf'],
    ['Economics', `Explore how emerging economies are tackling inflation in the wake of global supply chain issues and central bank interventions.`, 'Aarna Kapoor', 'pdfs/Research-Paper-Aarna-Kapoor_6821e3d3e16d2.pdf'],
    ['Economics', `What are the economic impacts of minimum wage laws on employment and business profitability?`, 'Ishika Punjabi', 'pdfs/Research-Paper-Ishika-Punjabi-_6821e4902aeb9.pdf'],
    ['Economics', `What are the determinants of income inequality within and between countries?`, 'Adrija Dutta', 'pdfs/Research-Paper-Adrija-Dutta_6821e50b5ec14 (1).pdf'],
    ['Economics', `What are the effects of long-term exposure to artificial intelligence (AI) interactions on emotional intelligence and empathy in humans?`, 'Aryana Bhadauria', 'pdfs/Research-Paper-Aryana-Bhadauria_6821e62204082.pdf'],
    ['Economics', `What impact have government incentives for startups had on employment and innovation in India?`, 'Krrish Somani', 'pdfs/Research-Paper-Krishh-Somani._6822edda0f7aa.pdf'],
    ['Economics', `What strategies can businesses adopt to remain competitive in an increasingly digital economy?`, 'Naisha Sahney', 'pdfs/Research-Paper-Naisha-Sahney._6822ee7d34f35.pdf'],
    ['Economics', `How Do Government Policies Affect Innovation and Technological Adoption in Small and Medium Enterprises (SMEs)?`, 'Avinash Balakrishnan', 'pdfs/Research-Paper-By-Avinash-Balakrishnan_6821e9cfcce86.pdf'],
    ['Economics', `The Influence of Seasonal Trends on E-commerce Sales — An Econometric Analysis`, 'Nikhil Pande', 'pdfs/Research-Paper-Nikhil-Pande_6822ef16bad19.pdf'],
    ['Economics', `How do behavioural biases influence asset pricing and the efficiency of financial markets?`, 'Paridhi Kumar', 'pdfs/Research-Paper-Paridhi-Kumar_6822efb81cebb.pdf'],
    ['Economics', `Assessing the role of SUMUL in furthering Human Development in Surat and Tapi`, 'Aadya Jain', 'pdfs/Research Paper By Aadya Jain (1) (3).pdf'],
    ['Economics', `What is the estimated economic cost of menopause-related productivity loss in the female workforce, and how does it vary across industries?`, 'Aadya Shakti Aggarwal', 'pdfs/Research Paper By Aadya Shakti Aggarwal.pdf'],
    ['Economics', `What is the impact of protectionist trade policies on innovation and productivity growth?`, 'Aamalia Khandelwal', 'pdfs/Research Paper By Aamalia Khandelwal.pdf'],
    ['Economics', `To What Extent Does Portfolio Diversification Reduce Systemic Risk During Global Financial Crises?`, 'Aaminah Patel', 'pdfs/Research Paper By Aaminah Patel (1).pdf'],
    ['Economics', `Rational Choices, Irrational Outcomes: Individually Optimal Decisions and Systemic Fragility in the 2008 Financial Crisis`, 'Aanya Bayana', 'pdfs/Research Paper By Aanya Bayana (1).pdf'],
    ['Economics', `What are the barriers that limit the utilization of central and state government schemes among rural women entrepreneurs in Telangana, and how do these barriers differ by education, caste, or income level?`, 'Aanya Gouravaram', 'pdfs/Research Paper By Aanya Gouravaram (4).pdf'],
    ['Economics', `How do default options and interface design impact consumer choices on financial apps and investment platforms?`, 'Aanya Rajgarhia', 'pdfs/Research Paper By Aanya Rajgarhia.pdf'],
    ['Economics', `How did Cold War geopolitical alignment affect the economic growth trajectories of non-aligned countries?`, 'Aarav Goyal', 'pdfs/Research Paper By Aarav Goyal (1).pdf'],
    ['Economics', `To what extent does the market concentration of large asset managers (e.g., BlackRock, Vanguard) pose systemic risks to global financial markets?`, 'Aarav Jhaveri', 'pdfs/Research Paper By Aarav Jhaveri (1).pdf'],
    ['Economics', `How do price changes affect household consumption patterns across income groups in India?`, 'Aarush Kapur', 'pdfs/Research Paper By Aarush Kapur.pdf'],
    ['Economics', `How effective are carbon pricing mechanisms (carbon taxes vs. cap-and-trade) in reducing CO2 emissions across OECD countries?`, 'Aayan Chopra', 'pdfs/Research Paper By Aayan Chopra (1).pdf'],
    ['Economics', `To what extent does the World Trade Organization still serve the interests of developing economies?`, 'Adarsh Prusti', 'pdfs/Research Paper By Adarsh Prusti (1).pdf'],
    ['Economics', `What Role Does Manufacturing-Led Industrialization Play in Reducing Regional Development Disparities within Karnataka?`, 'Aditri Shetty', 'pdfs/Research Paper By Aditri Shetty (1).pdf'],
    ['Economics', `How do alternative stock return measurement approaches differ in reflecting actual investor performance over time, and how might mismeasurement influence investor decision-making?`, 'Agastya Kapur', 'pdfs/Research Paper By Agastya Kapur.pdf'],
    ['Economics', `How effective is federated learning at handling real-world data differences compared to centralized AI training?`, 'Ahaan Gupta', 'pdfs/Research Paper By Ahaan Gupta (1).pdf'],
    ['Economics', `How do inflation-control strategies from the 1970s oil shock compare with central bank responses to post-pandemic inflation in the 2020s?`, 'Aisshaaria Gupta', 'pdfs/Research Paper By Aisshaaria Gupta (1).pdf'],
    ['Economics', `The Rise of Passive Investing: Its Long-Term Impact on Market Efficiency and Corporate Governance?`, 'Akshat Maheshwari', 'pdfs/Research Paper By Akshat Maheshwari (1).pdf'],
    ['Economics', `Does hosting a mega-event like the Olympics or FIFA World Cup significantly alter the trajectory of a country’s revenue trends when controlled for regional and global economic factors?`, 'Amishi Sureka', 'pdfs/Research Paper By Amishi Sureka. (1).pdf'],
    ['Economics', `To what extent do supply chain inefficiencies affect the quality, shelf life, and market competitiveness of agricultural produce in Punjab, and what role can cold storage and logistics infrastructure play in addressing these challenges?`, 'Amrit Jolly', 'pdfs/Research Paper By Amrit Jolly.pdf'],
    ['Economics', `How do foreign direct investments (FDIs) contribute to sustainable economic growth in developing economies?`, 'Ananya Dhull', 'pdfs/Research Paper By Ananya Dhull (1).pdf'],
    ['Economics', `To what extent do ambiguous regulations and rules impede the economic benefits derived from adventure sports activities in small regional economies?`, 'Angad Brar', 'pdfs/Research paper by Angad Brar(4).pdf'],
    ['Economics', `How Have Central Bank Interest Rate Policies After COVID-19 Affected Stock Market Volatility in Emerging and Developed Economies?`, 'Araash Bhargava', 'pdfs/Research Paper By Araash Bhargava.pdf'],
    ['Economics', `How do multinational firms balance marketing localization with financial efficiency when entering emerging markets?`, 'Aradhyaa Jain', 'pdfs/Research Paper By Aradhyaa Jain.pdf'],
    ['Economics', `Fixing the Fiscal in France: The Cause and Consequences of Reforms in Fiscal Policies and Taxation (1789-1814)`, 'Arav Talwar', 'pdfs/Research Paper By Arav Talwar (1).pdf'],
    ['Economics', `What economic policies were most influential in shaping the voting decisions of first-time voters in Saharanpur?`, 'Arish Talwar', 'pdfs/Research Paper By Arish Talwar.pdf'],
    ['Economics', `What is the long-term effect of inflation targeting on GDP growth in emerging economies?`, 'Arnav Agarwal', 'pdfs/Research Paper By Arnav Agarwal.pdf'],
    ['Economics', `How do ESG-focused investment strategies affect portfolio risk-return trade-offs compared to conventional asset allocation?`, 'Arshia Dargan', 'pdfs/Research Paper By Arshia Dargan..pdf'],
    ['Economics', `To what extent does the integration of offshoring strategies with efficient freight infrastructure and digital customs platforms shape export diversification and market access for developing nations?`, 'Aryaveer Mago', 'pdfs/Research Paper By Aryaveer Mago.pdf'],
    ['Economics', `How have disruptions in global grain supply (due to the Ukraine conflict) influenced food price inflation and food security in Sub-Saharan Africa and South Asia?`, 'Avandeeta Dewan', 'pdfs/Research Paper By Avandeeta Dewan.pdf'],
    ['Economics', `How do different types of nudges (e.g., defaults, incentives, social norms) impact decision-making in various contexts such as health, finance, and environmental sustainability?`, 'Aveer Kumar', 'pdfs/Research Paper By Aveer Kumar.pdf'],
    ['Economics', `How has Hindi cinema across decades reflected and shaped the shifting social choices on issues like feminism, environmentalism and nationalism?`, 'Aveer Mahajan', 'pdfs/Research Paper By Aveer Mahajan.pdf'],
    ['Economics', `How do macroeconomic indicators influence stock market returns in emerging economies?`, 'Ayaan Shanker', 'pdfs/Research Paper By Ayaan Shanker (3).pdf'],
    ['Economics', `How does the use of morphing wing technologies impact aerodynamic efficiency during various flight phases (takeoff, cruise, landing)?`, 'Ayush Vohra', 'pdfs/Research Paper By Ayush Vohra (2).pdf'],
    ['Economics', `How does cause-based marketing (e.g., supporting mental health or body positivity) affect consumer attachment to fitness brands?`, 'Cherissa Bhanushali', 'pdfs/Research Paper By Cherissa Bhanushali (1).pdf'],
    ['Economics', `How do algorithmic trading strategies affect price discovery and volatility in emerging market equity markets?`, 'Daksh Agrawal', 'pdfs/Research Paper By Daksh Agrawal (2).pdf'],
    ['Economics', `The Impact of Healthcare Subsidies on Health Outcomes and Labor Productivity in Low-Income Populations`, 'Devaditya Joshi', 'pdfs/Research Paper By Devaditya Joshi.pdf'],
    ['Economics', `Optimizing Supply Chain Efficiency in Manufacturing Industries: A Case Study of Emami`, 'Devarsh Goenka', 'pdfs/Research Paper By Devarsh Goenka.pdf'],
    ['Economics', `How has digital banking reshaped consumer trust in financial institutions?`, 'Dhanishita Kumar', 'pdfs/Research Paper By Dhanishita Kumar (1).pdf'],
    ['Economics', `How do manufacturing firms evaluate the financial trade-offs of investing in automation and digital technologies?`, 'Diya Bansal', 'pdfs/Research Paper By Diya Bansal.pdf'],
    ['Economics', `To what extent do over-the-counter testosterone boosters and protein supplements influence hormonal balance, metabolic markers, and athletic performance in young athletes?`, 'Diya Karthik', 'pdfs/Research Paper By Diya Karthik (2).pdf'],
    ['Economics', `What is the economic viability of modular construction in high-density housing projects?`, 'Hasan Onallah', 'pdfs/Research Paper By Hasan Onallah 2nd.pdf'],
    ['Economics', `How do modular prefabricated structures made of sustainable materials (e.g., cross-laminated timber panels, 3D-printed recycled plastics) alter the stress distribution and structural stability of residential housing?`, 'Hasan Onallah', 'pdfs/Research Paper By Hasan Onallah.pdf'],
    ['Economics', `How does access to microfinance influence key growth indicators such as revenue generation, employment creation, and business sustainability among rural small enterprises in India?`, 'Hersh Dugar', 'pdfs/Research Paper By Hersh Dugar.pdf'],
    ['Economics', `How are quantum principles used in GPS systems and atomic clocks to achieve high precision?`, 'Ishan Jain', 'pdfs/Research Paper By Ishan Jain (1).pdf'],
    ['Economics', `To what extent do ESG (environmental, social, and governance) disclosures affect investor behavior in global financial markets?`, 'Ishita Bharadia', 'pdfs/Research Paper By Ishita Bharadia (1).pdf'],
    ['Economics', `Appreciation and Admonitions amongst Consumers towards AI Generated Content and Human Centric Marketing as Advertising Strategies: Finding a Middle Path?`, 'Kahaan Juthani', 'pdfs/Research Paper By Kahaan Juthani.pdf'],
    ['Economics', `How can mathematical modeling and economic theory be used to predict and manage the impact of generative AI on labor market dynamics in emerging economies?`, 'Kaira Puri', 'pdfs/Research Paper By Kaira Puri (1).pdf'],
    ['Economics', `How has the introduction of digital financial products (e.g., mobile wallets, robo-advisors, fintech investment apps) altered portfolio preferences and savings rates in emerging markets?`, 'Krishang Garg', 'pdfs/Research paper by Krishang Garg (1).pdf'],
    ['Economics', `What are the barriers to accessing veterinary healthcare among marginalized livestock farmers, and how do these impact herd health and household resilience?`, 'Manori Labh', 'pdfs/Research Paper by Manori Labh (2).pdf'],
    ['Economics', `How can branding and value-based marketing improve customer loyalty in B2B precision tool manufacturing firms?`, 'Medhansh Singal', 'pdfs/Research Paper By Medhansh Singal.pdf'],
    ['Economics', `What are the barriers to accessing veterinary healthcare among marginalized livestock farmers, and how do these impact herd health and household resilience?`, 'Mrinal Labh', 'pdfs/Research Paper by Mrinal Labh.pdf'],
    ['Economics', `How Are Geopolitical Tensions Affecting Global Stock Market Volatility`, 'Naysa Singhal', 'pdfs/Research Paper By Naysa Singhal (2).pdf'],
    ['Economics', `How can data science models evaluate the effectiveness of government subsidies or carbon tax policies on energy consumption patterns?`, 'Neil Mehra', 'pdfs/Research Paper By Neil Mehra (3).pdf'],
    ['Economics', `The Cost-Benefit Analysis and Life-Cycle Assessment of the Transition towards Electric Vehicles across State, Market and Civil Society`, 'Niharika Dujodwala', 'pdfs/Research Paper By Niharika Dujodwala.pdf'],
    ['Economics', `How does urban migration influence real estate demand and informal housing growth?`, 'Nivaan Shah', 'pdfs/Research Paper By Nivaan Shaah (1).pdf'],
    ['Economics', `How rapidly do stock prices adjust to firm-specific information such as earnings announcements or dividend declarations?`, 'Paarth Sharma', 'pdfs/Research Paper By Paarth Sharma.pdf'],
    ['Economics', `What are the cellular mechanisms through which hyaluronic acid-based treatments improve skin hydration and elasticity?`, 'Parissa Luthra', 'pdfs/Research Paper By Parissa Luthra1 (1).pdf'],
    ['Economics', `To what extent do AI-powered recommendation engines affect consumer brand switching behavior?`, 'Parth Choudhary', 'pdfs/Research Paper By Parth Choudhary.pdf'],
    ['Economics', `To what extent does digital education contribute to long-term human capital formation and economic development globally?`, 'Parthvi Kandoi', 'pdfs/Research Paper By Parthvi Kandoi (3).pdf'],
    ['Economics', `How has the adoption of UPI (Unified Payments Interface) driven growth in India’s retail trade volume?`, 'Pranay Jain', 'pdfs/Research Paper by Pranay Jain.pdf'],
    ['Economics', `How are fintech innovations like AI-based trading platforms and digital wallets reshaping consumer behaviour and traditional banking models?`, 'Prisha Shah', 'pdfs/Research Paper By Prisha Shah..pdf'],
    ['Economics', `How do the effluent treatment plant (ETP) practices of Agro Keventer compare with those of Amul in terms of environmental compliance, operational efficiency, and sustainability outcomes?`, 'Rakshit Kapoor', 'pdfs/Research Paper By Rakshit Kapoor 2.pdf'],
    ['Economics', `How has the need for ISI certification influenced the adoption of modern food processing technologies and automated quality checks in Indian factories?`, 'Rakshit Kapoor', 'pdfs/Research Paper By Rakshit Kapoor.pdf'],
    ['Economics', `Does AI adoption enhance productivity without proportionately increasing employment in the formal sector? A comparative study of the USA and India.`, 'Ranvirr Pardasani', 'pdfs/Research Paper By Ranvirr Pardasani (1).pdf'],
    ['Economics', `What is the economic impact of transitioning to renewable energy in emerging economies?`, 'Ranyah Kapoor', 'pdfs/Research Paper By Ranyah Kapoor..pdf'],
    ['Economics', `What ethical dilemmas arise when balancing equality of opportunity with meritocracy in educational and employment settings?`, 'Reet Bhatia', 'pdfs/Research Paper By Reet Bhatia (3).pdf'],
    ['Economics', `To what extent can drone-based 3D mapping improve efficiency in urban infrastructure planning and development?`, 'Rihit Wadhwa', 'pdfs/Research Paper By Rihit Wadhwa.pdf'],
    ['Economics', `How do state-level labor policies vary in their treatment and support of informal and gig workers in India?`, 'Rishan Parekh', 'pdfs/Research Paper By Rishan Parekh.pdf'],
    ['Economics', `What psychological factors influence gamers’ decisions to download third-party algorithms for video games?`, 'Rohan Verma', 'pdfs/Research Paper By Rohan Verma (1).pdf'],
    ['Economics', `What is the long-term impact of inflation targeting on GDP growth in emerging economies?`, 'Rubi Ray', 'pdfs/Research Paper By Rubi Ray (1).pdf'],
    ['Economics', `To what extent are consumers shifting from established luxury labels to emerging fashion brands, and what factors (price sensitivity, sustainability concerns, digital influence, or identity expression) are driving this transition?`, 'Sagan Aggarwal', 'pdfs/Research Paper By Sagan Aggarwal (1).pdf'],
    ['Economics', `In what ways do digital capitalism and influencer culture amplify neoliberal patriarchal dynamics by monetizing feminist expression and activism?`, 'Samaira Charles', 'pdfs/Research Paper By Samaira Charles.pdf'],
    ['Economics', `How Does Sentiment Analysis of Product Reviews Impact the Perceived Trust and Purchase Intention of Sustainable Beauty Products?`, 'Sanah Sehgal', 'pdfs/Research Paper By Sanah Sehgal.pdf'],
    ['Economics', `To What Extent Does AI-Driven Personalization Increase Brand Loyalty Among Digital Consumers?`, 'Shaurya Prakash Roongta', 'pdfs/Research Paper By Shaurya Prakash Roongta. (1) (1).pdf'],
    ['Economics', `What are the effects of influencer marketing on consumer trust and purchasing decisions in global e-commerce?`, 'Shlok Sethia', 'pdfs/Research Paper By Shlok Sethia(2).pdf'],
    ['Economics', `What is the role of the prefrontal cortex in mediating rational vs. emotional consumer choices?`, 'Shreeya Rajgarhia', 'pdfs/Research Paper By Shreeya Rajgarhia.pdf'],
    ['Economics', `How can integrating Charkha-based cottage industries into modern supply chains promote Gandhian self-sufficiency by generating labour-intensive rural employment, enhancing income stability, and empowering marginalized groups in India?`, 'Sidhharth Pable', 'pdfs/Research Paper By Sidhharth Pable (1).pdf'],
    ['Economics', `How do perceptions of Minimum Support Price (MSP) influence crop choices and risk behaviour among farmers in northern India?`, 'Smera Manoj Thakkar', 'pdfs/Research Paper By Smera Manoj Thakkar.pdf'],
    ['Economics', `To What Extent are National Education Policies Aligning with Global Sustainable Development Goal 4?`, 'Swara Trivedi', 'pdfs/Research paper by Swara Trivedi (3).pdf'],
    ['Economics', `How do government subsidies for clean energy affect household energy choices in low-income regions?`, 'Terese Muhebwa', 'pdfs/Research Paper By Terese Muhebwa (1).pdf'],
    ['Economics', `How resilient are financial markets to geopolitical shocks (e.g., Russia–Ukraine war, U.S.–China tensions) compared to past crises?`, 'Udayveer Singh Tomar', 'pdfs/Research Paper By Udayveer Singh Tomar.pdf'],
    ['Economics', `How Have Advancements in Machine Learning Impacted the Predictive Accuracy of Asset Pricing Models?`, 'Veer Bhatia', 'pdfs/Research Paper By Veer Bhatia (2).pdf'],
    ['Economics', `How has ESG investing reshaped portfolio performance and risk-return tradeoffs in the post-pandemic era?`, 'Vibhav Sethu', 'pdfs/Research Paper By Vibhav Sethu (1).pdf'],
    ['Economics', `To what extent does housing finance drive household wealth creation and intergenerational asset transfer?`, 'Vikkraman Jatia', 'pdfs/Research Paper By Vikkraman Jatia.pdf'],
    ['Economics', `Can blockchain-enabled tokenization of property ownership create more liquidity in real estate markets?`, 'Viraj Jain', 'pdfs/Research Paper By Viraj Jain (1).pdf'],
    ['Economics', `How have advancements in AI and machine learning transformed asset allocation and risk assessment strategies in portfolio management?`, 'Vivaan Aneja', 'pdfs/Research Paper By Vivaan Aneja..pdf'],
    ['Economics', `How can game-theoretic models explain optimal move selection in mid-game scenarios under uncertainty?`, 'Vivaan Rana', 'pdfs/Research Paper By Vivaan Rana.pdf'],
    ['Economics', `Can sustainability-driven innovation create competitive advantages that lead to superior financial performance?`, 'Vivana Contractor', 'pdfs/Research Paper By Vivana Contractor (2).pdf'],
    ['Economics', `Is a standardized global nutritional index an effective tool for measuring and addressing malnutrition across countries with diverse socio-economic and cultural contexts?`, 'Yaj Pradeep Parameswaran', 'pdfs/Research Paper By Yaj Pradeep Parameswaran.pdf'],
    ['Economics', `To what extent does pH variation influence the antimicrobial efficacy of natural preservatives (e.g., neem extract, rosemary oil) compared to synthetic preservatives (e.g., sodium benzoate, parabens)?`, 'Yashasavini Arora', 'pdfs/Research Paper By Yashasavini Arora (3).pdf'],
    ['Economics', `How do online real estate broker systems influence market efficiency, buyer behavior, and the role of traditional intermediaries in the housing sector, and what policy measures can enhance their effectiveness while ensuring transparency and consumer protection?`, 'Yuavan Khubchandani', 'pdfs/Research Paper By Yuavan Khubchandani.pdf']
];

/* RAW_PAPERS ko library ke format (PAPERS) mein badalna — isko edit karne ki zaroorat nahi */
const PAPERS = RAW_PAPERS.map(r => Object.assign({
        subject: r[0],
        title: r[1],
        author: r[2],
        file: r[3] || ''
    },
    r[4] || {}
));

(function () {
    const PAGE = 9; // ek baar mein kitne paper dikhein
    const $ = id => document.getElementById(id);
    const grid = $('libGrid'),
        chipsBox = $('libChips'),
        count = $('libCount'),
        empty = $('libEmpty'),
        more = $('libMore'),
        search = $('libSearch'),
        sortSel = $('libSort');
    if (!grid) return;

    let subject = 'All',
        shown = PAGE;

    // subject chips (data se apne aap)
    const subjects = ['All', ...[...new Set(PAPERS.map(p => p.subject))].sort()];
    subjects.forEach(s => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = s;
        b.setAttribute('aria-pressed', String(s === 'All'));
        b.addEventListener('click', () => {
            subject = s;
            shown = PAGE;
            chipsBox.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
            render();
        });
        chipsBox.appendChild(b);
    });

    const matches = () => {
        const q = search.value.trim().toLowerCase();
        let list = PAPERS.filter(p =>
            (subject === 'All' || p.subject === subject) &&
            (!q || [p.title, p.author, p.subject, p.abstract || '', p.grade || '', String(p.year || '')].join(' ').toLowerCase().includes(q)));
        const mode = sortSel.value;
        list.sort((a, b) => mode === 'az' ? a.title.localeCompare(b.title) : mode === 'old' ? (a.year || 0) - (b.year || 0) : (b.year || 0) - (a.year || 0));
        return list;
    };

    const card = p => {
        const el = document.createElement('article');
        el.className = 'paper';
        el.innerHTML = '<div class="paper-top"><span class="paper-tag"></span><span class="paper-year"></span></div>' +
            '<h2></h2><p class="paper-meta"></p><p class="paper-abs"></p><div class="paper-actions"></div>';
        el.querySelector('.paper-tag').textContent = p.subject;
        el.querySelector('.paper-year').textContent = p.year || '';
        el.querySelector('h2').textContent = p.title;
        el.querySelector('.paper-meta').textContent = 'By ' + p.author + (p.grade ? ' · ' + p.grade : '');
        el.querySelector('.paper-abs').textContent = p.abstract || '';
        const act = el.querySelector('.paper-actions');
        if (p.file) {
            const a = document.createElement('a');
            a.className = 'btn btn-navy';
            a.href = encodeURI(p.file);
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = 'Read paper';
            act.appendChild(a);
        } else {
            const s = document.createElement('span');
            s.className = 'paper-soon';
            s.textContent = 'PDF coming soon';
            act.appendChild(s);
        }
        if ((p.abstract || '').length > 120) {
            const t = document.createElement('button');
            t.type = 'button';
            t.className = 'paper-toggle';
            t.textContent = 'Read abstract';
            t.addEventListener('click', () => {
                const o = el.classList.toggle('open');
                t.textContent = o ? 'Show less' : 'Read abstract';
            });
            act.appendChild(t);
        }
        return el;
    };

    function render() {
        const list = matches();
        grid.innerHTML = '';
        list.slice(0, shown).forEach(p => grid.appendChild(card(p)));
        count.textContent = list.length ? 'Showing ' + Math.min(shown, list.length) + ' of ' + list.length + ' paper' + (list.length === 1 ? '' : 's') : '';
        empty.hidden = list.length > 0;
        more.hidden = list.length <= shown;
    }

    search.addEventListener('input', () => {
        shown = PAGE;
        render();
    });
    $('libForm').addEventListener('submit', e => {
        e.preventDefault();
        shown = PAGE;
        render();
    });
    sortSel.addEventListener('change', () => {
        shown = PAGE;
        render();
    });
    more.addEventListener('click', () => {
        shown += PAGE;
        render();
    });
    $('libReset').addEventListener('click', () => {
        search.value = '';
        subject = 'All';
        shown = PAGE;
        chipsBox.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.textContent === 'All')));
        render();
    });
    render();
})();