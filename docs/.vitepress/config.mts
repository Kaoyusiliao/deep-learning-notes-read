import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '深度学习笔记 · 阅读笔记',
  description: 'Datawhale《深度学习笔记》逐章阅读笔记',
  base: '/deep-learning-notes-read/',
  markdown: {
    math: true,
    lineNumbers: true
  },
  themeConfig: {
    outline: { level: [2, 3], label: '本页目录' },
    nav: [
      {
        text: "首页",
        link: "/",
      },
      {
        text: "章节",
        items: [
          {
            text: "Part 1：深度学习基础",
            link: "/ch01/",
          },
          {
            text: "Part 2：卷积神经网络",
            link: "/ch05/",
          },
          {
            text: "Part 4：Attention 机制与 Transformer",
            link: "/ch09/",
          },
          {
            text: "Part 5：LLM 基础：架构、训练与规模化",
            link: "/ch11/",
          },
          {
            text: "Part 6：LLM 应用：评测、性能与推理系统",
            link: "/ch16/",
          },
          {
            text: "Part 8：LLM Serving：现代推理引擎与高性能服务",
            link: "/ch18/",
          },
        ],
      },
      {
        text: "原书",
        link: "https://datawhalechina.github.io/deep-learning-notes/zh/index.html",
      },
      {
        text: "仓库",
        link: "https://github.com/Kaoyusiliao/deep-learning-notes-read",
        target: "_blank",
      },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/Kaoyusiliao/deep-learning-notes-read",
      },
    ],
    sidebar: [
      {
        text: "Part 1：深度学习基础",
        items: [
          {
            text: "第 1 章 深度学习简介",
            collapsed: true,
            link: "/ch01/",
            items: [
              {
                text: "1.1 神经网络：一个可学习的函数",
                link: "/ch01/ch1.1-neural-network",
              },
              {
                text: "1.2 损失函数：模型如何知道自己错了多少",
                link: "/ch01/ch1.2-loss-function",
              },
              {
                text: "1.3 前向传播、反向传播与计算图",
                link: "/ch01/ch1.3-computation-graph",
              },
              {
                text: "1.4 梯度下降：从梯度到参数更新",
                link: "/ch01/ch1.4-gradient-descent",
              },
              {
                text: "1.5 为什么神经网络能够被训练：高维空间中的优化直觉",
                link: "/ch01/ch1.5-why-neural-networks-can-be-trained",
              },
              {
                text: "1.6 Chapter 1 练习题：深度学习简介",
                link: "/ch01/ch1.6-exercises",
              },
            ],
          },
          {
            text: "第 2 章 PyTorch 入门",
            collapsed: true,
            link: "/ch02/",
            items: [
              {
                text: "2.1 PyTorch 中的自动微分：从前向计算到反向传播",
                link: "/ch02/ch2.1-automatic-differentiation",
              },
              {
                text: "2.2 PyTorch 中的梯度模式：控制计算图的记录",
                link: "/ch02/ch2.2-autograd-contexts",
              },
              {
                text: "2.3 PyTorch 中的数据加载：Dataset、DataLoader 与批处理",
                link: "/ch02/ch2.3-dataset-and-dataloader",
              },
              {
                text: "2.4 PyTorch 中的 nn.Module：组织模型、参数与状态",
                link: "/ch02/ch2.4-nn-module",
              },
              {
                text: "2.5 PyTorch 中的优化器：从手动更新到参数组与状态管理",
                link: "/ch02/ch2.5-optimizer",
              },
              {
                text: "2.6 PyTorch 中的训练循环：把数据、模型和优化器连接起来",
                link: "/ch02/ch2.6-training-loop",
              },
              {
                text: "2.7 PyTorch 中的 Checkpoint：中断训练后如何继续",
                link: "/ch02/ch2.7-checkpoint-resuming",
              },
              {
                text: "2.8 Chapter 2 练习题： PyTorch 基础与训练流程",
                link: "/ch02/ch2.8-exercises",
              },
            ],
          },
          {
            text: "第 3 章 多层感知机：从单层到深层的非线性建模",
            collapsed: true,
            link: "/ch03/",
            items: [
              {
                text: "3.1 从线性分类器到 MLP：为什么需要隐藏层",
                link: "/ch03/ch3.1-from-linear-model-to-mlp",
              },
              {
                text: "3.2 激活函数：给神经网络加入非线性",
                link: "/ch03/ch3.2-activation-functions",
              },
              {
                text: "3.3 Softmax 与 Cross Entropy：从 logits 到分类损失",
                link: "/ch03/ch3.3-softmax-cross-entropy",
              },
              {
                text: "3.4 线性层的前向传播与反向传播",
                link: "/ch03/ch3.4-linear-layer",
              },
              {
                text: "3.5 用 NumPy 搭建完整 MLP",
                link: "/ch03/ch3.5-mlp-from-scratch",
              },
              {
                text: "3.6 用 NumPy 在 MNIST 上训练 MLP",
                link: "/ch03/ch3.6-train-mlp-on-mnist",
              },
              {
                text: "3.7 反向传播检查：用数值梯度验证手写 backward",
                link: "/ch03/ch3.7-gradient-checking",
              },
              {
                text: "3.8 用 PyTorch nn.Module 重新实现 MLP",
                link: "/ch03/ch3.8-mlp-with-pytorch",
              },
              {
                text: "3.9 Chapter 3 练习题：多层感知机",
                link: "/ch03/ch3.9-exercises",
              },
            ],
          },
          {
            text: "第 4 章 优化算法：神经网络如何更新参数",
            collapsed: true,
            link: "/ch04/",
            items: [
              {
                text: "4.1 从梯度下降到 SGD",
                link: "/ch04/ch4.1-gradient-descent",
              },
              {
                text: "4.2 Momentum 与 Nesterov Momentum",
                link: "/ch04/ch4.2-momentum-nesterov",
              },
              {
                text: "4.3 Adagrad：自适应学习率的起点",
                link: "/ch04/ch4.3-adagrad",
              },
              {
                text: "4.4 RMSprop 与 Adadelta：修正学习率衰减",
                link: "/ch04/ch4.4-rmsprop-adadelta",
              },
              {
                text: "4.5 Adam：Momentum 与 RMSprop 的结合",
                link: "/ch04/ch4.5-adam",
              },
              {
                text: "4.6 AdamW：解耦权重衰减",
                link: "/ch04/ch4.6-adamw",
              },
              {
                text: "4.7 Muon：矩阵参数的正交化更新",
                link: "/ch04/ch4.7-muon",
              },
              {
                text: "4.8 优化器地图：不同优化算法该在什么时候使用",
                link: "/ch04/ch4.8-optimizer-practice",
              },
              {
                text: "4.9 学习率调度器：让学习率随训练过程变化",
                link: "/ch04/ch4.9-learning-rate-schedulers",
              },
              {
                text: "4.10 Chapter 4 练习题：优化算法",
                link: "/ch04/ch4.10-exercises",
              },
            ],
          },
        ],
      },
      {
        text: "Part 2：卷积神经网络",
        items: [
          {
            text: "第 5 章 卷积神经网络：从局部感知到全局建模",
            collapsed: true,
            link: "/ch05/",
            items: [
              {
                text: "5.1 从 MLP 到 CNN：为什么图像需要卷积",
                link: "/ch05/ch5.1-from-mlp-to-cnn",
              },
              {
                text: "5.2 卷积层的计算：Kernel、Padding、Stride 与通道",
                link: "/ch05/ch5.2-convolution",
              },
              {
                text: "5.3 从零实现 Conv2d：从滑动窗口到 PyTorch 模块",
                link: "/ch05/ch5.3-conv2d-from-scratch",
              },
              {
                text: "5.4 池化与下采样：Max Pooling，Avg Pooling 和 Adaptive Pooling",
                link: "/ch05/ch5.4-pooling-and-downsampling",
              },
              {
                text: "5.5 搭建一个简单 CNN：从特征提取到图像分类",
                link: "/ch05/ch5.5-build-a-simple-cnn",
              },
              {
                text: "5.6 LeNet：卷积、池化与全连接的早期模板",
                link: "/ch05/ch5.6-lenet",
              },
              {
                text: "5.7 Chapter 5 练习题：卷积神经网络",
                link: "/ch05/ch5.7-exercises",
              },
            ],
          },
          {
            text: "第 6 章 正则化与归一化：让深层网络更稳定",
            collapsed: true,
            link: "/ch06/",
            items: [
              {
                text: "6.1 为什么深层网络需要正则化与归一化",
                link: "/ch06/ch6.1-why-regularization-and-normalization",
              },
              {
                text: "6.2 Dropout：通过随机失活减少过拟合",
                link: "/ch06/ch6.2-dropout",
              },
              {
                text: "6.3 BatchNorm：利用 batch 统计量稳定训练",
                link: "/ch06/ch6.3-batch-normalization",
              },
              {
                text: "6.4 LayerNorm：在单个样本内部归一化特征",
                link: "/ch06/ch6.4-layer-normalization",
              },
              {
                text: "6.5 InstanceNorm：对样本的每个通道进行归一化",
                link: "/ch06/ch6.5-instance-normalization",
              },
              {
                text: "6.6 GroupNorm：在通道组内归一化特征",
                link: "/ch06/ch6.6-group-normalization",
              },
              {
                text: "6.7 RMSNorm：不做均值中心化的特征尺度归一化",
                link: "/ch06/ch6.7-rms-normalization",
              },
              {
                text: "6.8 归一化方法的统一视角：统计量到底在哪些维度上计算",
                link: "/ch06/ch6.8-normalization-unified-view",
              },
              {
                text: "6.9 Chapter 6 练习题：正则化与归一化",
                link: "/ch06/ch6.9-exercises",
              },
            ],
          },
        ],
      },
      {
        text: "Part 4：Attention 机制与 Transformer",
        items: [
          {
            text: "第 9 章 Attention 与 Transformer：从动态检索到序列建模",
            collapsed: true,
            link: "/ch09/",
            items: [
              {
                text: "9.1 Bahdanau Attention：从信息压缩到动态检索",
                link: "/ch09/ch9.1-bahdanau-attention",
              },
              {
                text: "9.2 Cross-Attention：一个序列查询另一个序列",
                link: "/ch09/ch9.2-cross-attention",
              },
              {
                text: "9.3 Self-Attention：序列内部的信息交互",
                link: "/ch09/ch9.3-self-attention",
              },
              {
                text: "9.4 Multi-Head Attention：从单一视角到多重视角",
                link: "/ch09/ch9.4-multi-head-attention",
              },
              {
                text: "9.5 Positional Encoding：给 Attention 补上位置信息",
                link: "/ch09/ch9.5-positional-encoding",
              },
              {
                text: "9.6 Transformer Encoder：把 Self-Attention 堆起来",
                link: "/ch09/ch9.6-transformer-encoder",
              },
              {
                text: "9.7 Transformer Decoder：Masked Self-Attention 与 Cross-Attention",
                link: "/ch09/ch9.7-transformer-decoder",
              },
              {
                text: "9.8 Encoder-Decoder Transformer：把 Encoder 和 Decoder 连接起来",
                link: "/ch09/ch9.8-encoder-decoder-transformer",
              },
              {
                text: "9.9 KV Cache：为什么推理时不用重复算过去",
                link: "/ch09/ch9.9-kv-cache",
              },
              {
                text: "9.10 Transformer 的三种不同架构：理解、生成与输入输出转换",
                link: "/ch09/ch9.10-transformer-architectures",
              },
              {
                text: "9.11 Hugging Face Transformers API：从结构到调用",
                link: "/ch09/ch9.11-hugging-face-transformers-api",
              },
              {
                text: "9.12 Chapter 9 练习题：Attention 与 Transformer",
                link: "/ch09/ch9.12-exercises",
              },
            ],
          },
          {
            text: "第 10 章 高效 Attention 实现：从 Memory-Efficient Attention 到 FlashAttention",
            collapsed: true,
            link: "/ch10/",
            items: [
              {
                text: "10.1 为什么 Attention 是 IO-Bound",
                link: "/ch10/ch10.1-attention-is-io-bound",
              },
              {
                text: "10.2 FlashAttention v1：消除 Attention 的 IO 瓶颈",
                link: "/ch10/ch10.2-flash-attention-v1",
              },
            ],
          },
        ],
      },
      {
        text: "Part 5：LLM 基础：架构、训练与规模化",
        items: [
          {
            text: "第 11 章 从零实现 GPT：从 Transformer Decoder 到 GPT-2",
            collapsed: true,
            link: "/ch11/",
            items: [
              {
                text: "11.1 语言模型在预测什么：Next-Token Prediction",
                link: "/ch11/ch11.1-next-token-prediction",
              },
              {
                text: "11.2 MiniGPT：从 Causal GPT Block 到语言模型",
                link: "/ch11/ch11.2-minigpt",
              },
              {
                text: "11.3 Tokenizer：字符、BPE 与词表",
                link: "/ch11/ch11.3-tokenizer",
              },
              {
                text: "11.4 Embedding、LM Head 与 Weight Tying",
                link: "/ch11/ch11.4-weight-tying",
              },
              {
                text: "11.5 在 TinyStories 上训练 MiniGPT",
                link: "/ch11/ch11.5-train-minigpt",
              },
              {
                text: "11.6 从训练到生成：Temperature、Top-k、Top-p",
                link: "/ch11/ch11.6-generation",
              },
              {
                text: "11.7 GPT-2：从 MiniGPT 到预训练语言模型",
                link: "/ch11/ch11.7-gpt2-vs-minigpt",
              },
              {
                text: "11.8 Chapter 11 练习题：从零实现 GPT-2",
                link: "/ch11/ch11.8-exercises",
              },
            ],
          },
          {
            text: "第 12 章 LLM 训练工程：显存、计算与并行训练",
            collapsed: true,
            link: "/ch12/",
            items: [
              {
                text: "12.1 LLM 训练显存账本：参数、激活与状态",
                link: "/ch12/ch12.1-memory-ledger",
              },
              {
                text: "12.2 FLOPs、Memory 与 Arithmetic Intensity：为什么不是只看计算量",
                link: "/ch12/ch12.2-roofline",
              },
              {
                text: "12.3 Profiling：怎么知道代码慢在哪里",
                link: "/ch12/ch12.3-profiling",
              },
              {
                text: "12.4 Mixed Precision：FP32、FP16、BF16 与 Loss Scaling",
                link: "/ch12/ch12.4-mixed-precision",
              },
              {
                text: "12.5 Gradient Accumulation：显存不够时如何模拟大 Batch",
                link: "/ch12/ch12.5-gradient-accumulation",
              },
              {
                text: "12.6 Activation Checkpointing：用重计算换显存",
                link: "/ch12/ch12.6-activation-checkpointing",
              },
              {
                text: "12.7 现代 Attention API 与 Hugging Face Kernels",
                link: "/ch12/ch12.7-modern-attention-apis",
              },
              {
                text: "12.8 Triton 入门：什么时候需要自己写 Kernel",
                link: "/ch12/ch12.8-triton",
              },
              {
                text: "12.9 分布式训练入门：DDP、ZeRO 与 FSDP 的直觉",
                link: "/ch12/ch12.9-distributed-training",
              },
              {
                text: "12.10 大模型 Checkpoint：模型、优化器与分布式状态如何恢复",
                link: "/ch12/ch12.10-large-model-checkpoint",
              },
              {
                text: "12.11 Chapter 12 练习题：LLM 训练工程",
                link: "/ch12/ch12.11-exercises",
              },
            ],
          },
        ],
      },
      {
        text: "Part 6：LLM 应用：评测、性能与推理系统",
        items: [
          {
            text: "第 16 章 LLM 推理系统：从 Request 到 GPU Execution",
            collapsed: true,
            link: "/ch16/",
            items: [
              {
                text: "16.1 从 generate() 到 Inference Engine：为什么大模型推理需要一个系统",
                link: "/ch16/ch16.1-inference-engine",
              },
            ],
          },
        ],
      },
      {
        text: "Part 8：LLM Serving：现代推理引擎与高性能服务",
        items: [
          {
            text: "第 18 章 vLLM：从 LLM 推理到高性能推理框架",
            collapsed: true,
            link: "/ch18/",
            items: [
              {
                text: "18.1 从 generate() 到 vLLM：为什么推理需要一个 Engine",
                link: "/ch18/ch18.1-vllm-overview",
              },
            ],
          },
        ],
      },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    docFooter: { prev: '上一节', next: '下一节' },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    footer: {
      message: '阅读笔记，仅供学习交流；内容版权归原书作者所有。',
      copyright: '基于 Datawhale《深度学习笔记》整理'
    }
  }
})
