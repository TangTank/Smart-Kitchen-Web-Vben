import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { getPopupContainer } from '@vben/utils';

import { getDictOptions } from '#/utils/dict';
import { renderDict } from '#/utils/render';

/** 查询表单 */
export const querySchema: FormSchemaGetter = () => [
  // {
  //   component: 'Input',
  //   fieldName: 'parentId',
  //   label: '父标签ID(0为顶级)',
  // },
  {
    component: 'Input',
    fieldName: 'tagName',
    label: '标签名称',
  },
  // {
  //   component: 'Input',
  //   fieldName: 'sortNum',
  //   label: '显示顺序',
  // },
  {
    component: 'Select',
    fieldName: 'status',
    label: '状态',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sys_normal_disable'),
    },
  },
];

/** 表格列配置 */
export const columns: VxeGridProps['columns'] = [
  // {
  //   title: '标签ID',
  //   field: 'tagId',
  //   treeNode: true,
  // },
  // {
  //   title: '父标签ID(0为顶级)',
  //   field: 'parentId',
  // },
  {
    title: '标签名称',
    field: 'tagName',
    treeNode: true,
  },
  {
    title: '显示顺序',
    field: 'sortNum',
  },
  {
    title: '状态',
    field: 'status',
    slots: {
      default: ({ row }) => {
        return renderDict(row.status, 'sys_normal_disable');
      },
    },
  },
  {
    title: '备注',
    field: 'remark',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    resizable: false,
    width: 'auto',
  },
];

/** 弹窗表单 */
export const modalSchema: FormSchemaGetter = () => [
  {
    label: '主键',
    fieldName: 'tagId',
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
  },
  {
    label: '父标签ID(0为顶级)',
    fieldName: 'parentId',
    component: 'TreeSelect',
    componentProps: {
      // TODO 配置树数据源
      // treeData: treeOptions,
      fieldNames: { label: 'tagName', value: 'tagId', children: 'children' },
      treeDefaultExpandAll: true,
    },
  },
  {
    label: '标签名称',
    fieldName: 'tagName',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '显示顺序',
    fieldName: 'sortNum',
    component: 'Input',
  },
  {
    label: '状态(0正常 1停用)',
    fieldName: 'status',
    component: 'RadioGroup',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sys_normal_disable'),
    },
  },
  {
    label: '备注',
    fieldName: 'remark',
    component: 'Textarea',
  },
];
